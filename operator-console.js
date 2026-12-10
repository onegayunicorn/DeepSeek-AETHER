const STORAGE_KEY = 'aether.operator.agents.v1';
const t = (key, values) => window.miniappI18n?.t(key, values) ?? key;
const $ = (selector) => document.querySelector(selector);

export function initOperatorConsole({ showPanel }) {
  const state = { agents: [], chatBusy: false };
  const storage = window.miniappsAI?.storage;

  function message(node, key, values) {
    if (node) node.textContent = t(key, values);
  }

  async function persistAgents() {
    if (!storage?.setItem) return;
    try {
      await storage.setItem(STORAGE_KEY, JSON.stringify(state.agents));
    } catch {
      message($('#agentStatus'), 'operator.storageError');
    }
  }

  async function loadAgents() {
    if (!storage?.getItem) return;
    try {
      const raw = await storage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (Array.isArray(saved)) {
        state.agents = saved.filter((agent) => agent && typeof agent.id === 'string' && typeof agent.name === 'string')
          .map((agent) => ({ id: agent.id, name: agent.name.slice(0, 48), role: String(agent.role || '').slice(0, 120), skills: Array.isArray(agent.skills) ? agent.skills.filter((skill) => typeof skill === 'string').slice(0, 12) : [], running: Boolean(agent.running), createdAt: Number(agent.createdAt) || Date.now() }));
      }
    } catch {
      message($('#agentStatus'), 'operator.storageLoadError');
    }
    renderAgents();
  }

  function addChatLine(kind, text, label) {
    const transcript = $('#chatTranscript');
    const item = document.createElement('article');
    item.className = `chat-line ${kind}`;
    const heading = document.createElement('strong');
    heading.textContent = label;
    const body = document.createElement('p');
    body.textContent = text;
    item.append(heading, body);
    transcript.append(item);
    transcript.scrollTop = transcript.scrollHeight;
  }

  function renderAgents() {
    const list = $('#agentList');
    const empty = $('#agentEmpty');
    const count = $('#agentCount');
    if (!list) return;
    list.replaceChildren();
    empty.hidden = state.agents.length > 0;
    count.textContent = String(state.agents.length);
    state.agents.forEach((agent) => {
      const item = document.createElement('li');
      item.className = 'agent-card';
      const details = document.createElement('div');
      details.className = 'agent-card-copy';
      const title = document.createElement('h4');
      title.textContent = agent.name;
      const role = document.createElement('p');
      role.textContent = agent.role;
      const skillList = document.createElement('p');
      skillList.className = 'agent-skills';
      skillList.textContent = agent.skills.length ? agent.skills.join(' · ') : t('operator.noSkills');
      const status = document.createElement('span');
      status.className = `agent-state ${agent.running ? 'is-running' : 'is-idle'}`;
      status.textContent = t(agent.running ? 'operator.running' : 'operator.idle');
      details.append(title, role, skillList, status);
      const actions = document.createElement('div');
      actions.className = 'agent-actions';
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = `button ${agent.running ? 'button-quiet' : 'button-primary'}`;
      toggle.textContent = t(agent.running ? 'operator.stopAgent' : 'operator.startAgent');
      toggle.setAttribute('aria-label', t(agent.running ? 'operator.stopNamedAgent' : 'operator.startNamedAgent', { name: agent.name }));
      toggle.addEventListener('click', async () => {
        agent.running = !agent.running;
        renderAgents();
        await persistAgents();
        message($('#agentStatus'), agent.running ? 'operator.agentStarted' : 'operator.agentStopped', { name: agent.name });
      });
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'button button-quiet';
      remove.textContent = t('operator.removeAgent');
      remove.setAttribute('aria-label', t('operator.removeNamedAgent', { name: agent.name }));
      remove.addEventListener('click', async () => {
        state.agents = state.agents.filter((entry) => entry.id !== agent.id);
        renderAgents();
        await persistAgents();
        message($('#agentStatus'), 'operator.agentRemoved', { name: agent.name });
      });
      actions.append(toggle, remove);
      item.append(details, actions);
      list.append(item);
    });
  }

  function appendTerminal(text, kind = 'output') {
    const output = $('#terminalOutput');
    const line = document.createElement('div');
    line.className = `terminal-line ${kind}`;
    line.textContent = text;
    output.append(line);
    output.scrollTop = output.scrollHeight;
  }

  function runSafeCommand(raw) {
    const input = raw.trim();
    if (!input) return;
    appendTerminal(`› ${input}`, 'command');
    const [command, ...parts] = input.split(/\s+/);
    const rest = parts.join(' ');
    switch (command.toLowerCase()) {
      case 'help': appendTerminal(t('operator.helpOutput')); break;
      case 'clear': $('#terminalOutput').replaceChildren(); break;
      case 'date': appendTerminal(new Date().toLocaleString()); break;
      case 'status': appendTerminal(t('operator.statusOutput', { count: state.agents.length, running: state.agents.filter((agent) => agent.running).length })); break;
      case 'agents': appendTerminal(state.agents.length ? state.agents.map((agent) => `${agent.name} — ${t(agent.running ? 'operator.running' : 'operator.idle')}`).join('\n') : t('operator.noAgentsOutput')); break;
      case 'echo': appendTerminal(rest || t('operator.echoEmpty')); break;
      default: appendTerminal(t('operator.commandBlocked'), 'terminal-error');
    }
  }

  async function testBridge(event, kind) {
    event.preventDefault();
    const prefix = kind === 'termux' ? 'termux' : 'jin';
    const base = $(`#${prefix}Url`).value.trim().replace(/\/$/, '');
    const path = $(`#${prefix}Health`).value.trim();
    const output = $(`#${prefix}Status`);
    if (!base) {
      message(output, 'operator.enterBridgeUrl');
      output.className = 'bridge-status is-error';
      return;
    }
    let target;
    try {
      const baseUrl = new URL(base);
      if (!['http:', 'https:'].includes(baseUrl.protocol)) throw new Error('scheme');
      target = new URL(path.startsWith('/') ? path : `/${path}`, `${baseUrl.origin}${baseUrl.pathname.replace(/\/$/, '')}/`);
      if (target.origin !== baseUrl.origin) throw new Error('origin');
    } catch {
      message(output, 'operator.invalidBridgeUrl');
      output.className = 'bridge-status is-error';
      return;
    }
    message(output, 'operator.checkingBridge');
    output.className = 'bridge-status is-loading';
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6500);
    try {
      const response = await fetch(target.href, { method: 'GET', headers: { Accept: 'application/json' }, signal: controller.signal });
      if (!response.ok) throw new Error('response');
      message(output, 'operator.bridgeConnected');
      output.className = 'bridge-status is-connected';
    } catch {
      message(output, 'operator.bridgeFailed');
      output.className = 'bridge-status is-error';
    } finally {
      window.clearTimeout(timer);
    }
  }

  document.querySelectorAll('[data-workspace]').forEach((button) => {
    button.addEventListener('click', () => showPanel(button.dataset.workspace));
  });

  $('#agentCreateForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = $('#agentName').value.trim();
    const role = $('#agentRole').value.trim();
    if (!name || !role) return;
    state.agents.unshift({
      id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name, role,
      skills: $('#agentSkills').value.split(',').map((skill) => skill.trim()).filter(Boolean).slice(0, 12),
      running: false,
      createdAt: Date.now(),
    });
    event.currentTarget.reset();
    renderAgents();
    await persistAgents();
    message($('#agentStatus'), 'operator.agentCreated', { name });
  });

  $('#chatEndpointForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const value = $('#chatEndpoint').value.trim();
    if (!value) {
      $('#chatEndpoint').focus();
      return;
    }
    try {
      const url = new URL(value);
      if (!['http:', 'https:'].includes(url.protocol)) throw new Error('scheme');
      $('#chatEndpoint').value = url.href;
      $('#chatModeBadge').textContent = t('operator.apiMode');
      message($('#chatStatus'), 'operator.endpointReady');
    } catch {
      message($('#chatStatus'), 'operator.invalidChatUrl');
    }
  });

  $('#orchestratorChatForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    if (state.chatBusy) return;
    const input = $('#chatMessage');
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    addChatLine('user', text, t('operator.you'));
    const endpoint = $('#chatEndpoint').value.trim();
    const send = $('#sendChatBtn');
    send.disabled = true;
    state.chatBusy = true;
    message($('#chatStatus'), endpoint ? 'operator.sendingRequest' : 'operator.demoReplying');
    try {
      if (!endpoint) {
        await new Promise((resolve) => window.setTimeout(resolve, 350));
        addChatLine('assistant demo-reply', t('operator.demoReply', { count: state.agents.length }), t('operator.demoAssistant'));
        message($('#chatStatus'), 'operator.demoComplete');
        return;
      }
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ message: text, source: 'aether-browser-console' }),
      });
      let data = {};
      try { data = await response.json(); } catch { /* handled as a friendly service response below */ }
      if (!response.ok) throw new Error('http');
      const reply = [data.content, data.answer, data.response].find((value) => typeof value === 'string' && value.trim());
      if (!reply) throw new Error('empty');
      addChatLine('assistant', reply, t('operator.orchestrator'));
      message($('#chatStatus'), 'operator.apiComplete');
    } catch {
      message($('#chatStatus'), 'operator.chatRequestFailed');
    } finally {
      state.chatBusy = false;
      send.disabled = false;
    }
  });

  $('#terminalForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = $('#terminalInput');
    runSafeCommand(input.value);
    input.value = '';
    input.focus();
  });
  $('#clearTerminal').addEventListener('click', () => $('#terminalOutput').replaceChildren());
  $('#termuxForm').addEventListener('submit', (event) => testBridge(event, 'termux'));
  $('#jinForm').addEventListener('submit', (event) => testBridge(event, 'jin'));

  addChatLine('assistant', t('operator.welcomeMessage'), t('operator.demoAssistant'));
  appendTerminal(t('operator.terminalWelcome'));
  renderAgents();
  loadAgents();
}
