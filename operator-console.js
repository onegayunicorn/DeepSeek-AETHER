const STORAGE_KEY = 'aether.operator.agents.v1';
const t = (key, values) => window.miniappI18n?.t(key, values) ?? key;
const $ = (selector) => document.querySelector(selector);

export function initOperatorConsole({ showPanel }) {
  const state = { agents: [], chatBusy: false, modelBusy: false, modelConnected: false, models: [], chatHistory: [], platformModels: [], platformChatHistory: [], platformBusy: false };
  const storage = window.miniappsAI?.storage;
  const starterModels = [
    { id: 'deepseek-r1:1.5b', title: 'operator.deepseekStarter', detail: 'operator.deepseekStarterDetail' },
    { id: 'qwen2.5:1.5b', title: 'operator.qwenStarter', detail: 'operator.qwenStarterDetail' },
    { id: 'llama3.2:1b', title: 'operator.llamaStarter', detail: 'operator.llamaStarterDetail' },
  ];
  const platformModelCatalog = [
    { id: 'dc2db118-7888-466a-a8d1-bf9d96bab4b6', title: 'DeepSeek V4 Flash Instant' },
    { id: 'ce8639cd-2256-48ba-871f-ddae50c6cc16', title: 'DeepSeek V4 Flash 0731 Instant' },
    { id: '19c9d93b-9e8e-4fea-be0f-4962d74a4a32', title: 'Gemma 4 31B' },
    { id: '7d2c89e7-5ee2-4360-8f63-b784c1d2150e', title: 'Gemini 2.5 Flash-Lite' },
    { id: '9809b841-1ce0-4bca-a96c-8dee9ddbcaf1', title: 'Llama 3.2 3B' },
  ];

  function message(node, key, values) {
    if (node) node.textContent = t(key, values);
  }

  function modelBase() {
    const value = $('#modelHost').value.trim().replace(/\/+$/, '');
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error('url');
    return url.href;
  }

  function modelUrl(path) {
    const base = modelBase();
    return new URL(String(path).replace(/^\/+/, ''), base.endsWith('/') ? base : `${base}/`).href;
  }

  function modelHostBlockedByPreview() {
    if (location.hostname !== 'preview.miniapps.ai') return false;
    try {
      const host = new URL($('#modelHost').value.trim()).hostname.toLowerCase();
      return host === 'localhost' || host.endsWith('.localhost') || host === '::1' || host === '[::1]' || host.startsWith('127.');
    } catch {
      return false;
    }
  }

  async function refreshPlatformModels() {
    const select = $('#platformModelSelect');
    const button = $('#refreshPlatformModelsBtn');
    select.disabled = true;
    button.disabled = true;
    $('#platformAiBadge').textContent = t('operator.platformAiChecking');
    message($('#platformAiStatus'), 'operator.platformAiCheckingStatus');
    try {
      if (!window.miniappsAI?.listModels) throw new Error('unavailable');
      const available = await window.miniappsAI.listModels({ inputs: ['text'], outputs: ['text'] });
      const byId = new Map((Array.isArray(available) ? available : []).filter((model) => model && typeof model.id === 'string').map((model) => [model.id, model]));
      state.platformModels = platformModelCatalog.filter((model) => byId.has(model.id)).map((model) => ({ ...model, title: byId.get(model.id).title || model.title }));
      const prior = select.value;
      select.replaceChildren();
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = state.platformModels.length ? t('operator.platformAiChoosePlaceholder') : t('operator.platformAiNone');
      select.append(placeholder);
      state.platformModels.forEach((model) => {
        const option = document.createElement('option');
        option.value = model.id;
        option.textContent = `${model.title} · ${t('operator.platformAiFreeTag')}`;
        select.append(option);
      });
      if (state.platformModels.some((model) => model.id === prior)) select.value = prior;
      else if (state.platformModels.length) select.value = state.platformModels[0].id;
      select.disabled = !state.platformModels.length;
      $('#platformAiBadge').textContent = t(state.platformModels.length ? 'operator.platformAiReady' : 'operator.platformAiUnavailable');
      message($('#platformAiStatus'), state.platformModels.length ? 'operator.platformAiFound' : 'operator.platformAiNoneStatus', { count: state.platformModels.length });
      updateChatMode();
    } catch {
      state.platformModels = [];
      select.replaceChildren();
      const option = document.createElement('option');
      option.value = '';
      option.textContent = t('operator.platformAiUnavailable');
      select.append(option);
      select.disabled = true;
      $('#platformAiBadge').textContent = t('operator.platformAiUnavailable');
      message($('#platformAiStatus'), 'operator.platformAiLoadFailed');
    } finally {
      button.disabled = false;
    }
  }

  function updateChatMode() {
    const hosted = $('#platformModelSelect')?.value;
    const local = $('#localModelSelect')?.value;
    const endpoint = $('#chatEndpoint')?.value.trim();
    $('#chatModeBadge').textContent = t(hosted ? 'operator.platformAiMode' : local ? 'operator.localModelMode' : endpoint ? 'operator.apiMode' : 'operator.demoMode');
  }

  function setModelBusy(busy) {
    state.modelBusy = busy;
    const unavailable = modelHostBlockedByPreview();
    $('#refreshModelsBtn').disabled = busy || !$('#modelHost').value.trim() || unavailable;
    $('#uploadModelBtn').disabled = busy || !$('#modelHost').value.trim() || unavailable;
    document.querySelectorAll('[data-pull-model]').forEach((button) => { button.disabled = busy || !$('#modelHost').value.trim() || unavailable; });
    $('#modelConnectionBadge').textContent = t(busy ? 'operator.modelWorking' : state.modelConnected ? 'operator.modelConnected' : 'operator.modelDisconnected');
  }

  function renderModelCatalog() {
    const catalog = $('#modelCatalog');
    if (!catalog) return;
    catalog.replaceChildren();
    starterModels.forEach((model) => {
      const card = document.createElement('article');
      card.className = 'model-card';
      const title = document.createElement('h5');
      title.textContent = t(model.title);
      const detail = document.createElement('p');
      detail.textContent = t(model.detail);
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button button-secondary';
      action.dataset.pullModel = model.id;
      action.textContent = t('operator.downloadModel');
      action.disabled = !$('#modelHost').value.trim() || state.modelBusy || modelHostBlockedByPreview();
      action.addEventListener('click', () => pullModel(model.id));
      card.append(title, detail, action);
      catalog.append(card);
    });
  }

  function renderModelOptions(models) {
    const select = $('#localModelSelect');
    const prior = select.value;
    select.replaceChildren();
    if (!models.length) {
      const option = document.createElement('option');
      option.value = '';
      option.textContent = t('operator.noModelsFound');
      select.append(option);
      select.disabled = true;
      $('#chatModeBadge').textContent = t('operator.demoMode');
      return;
    }
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = t('operator.chooseLocalModel');
    select.append(placeholder);
    models.forEach((model) => {
      if (!model || typeof model.name !== 'string') return;
      const option = document.createElement('option');
      option.value = model.name;
      option.textContent = model.name;
      select.append(option);
    });
    select.disabled = false;
    if (models.some((model) => model?.name === prior)) select.value = prior;
    $('#chatModeBadge').textContent = select.value ? t('operator.localModelMode') : t('operator.demoMode');
  }

  async function refreshModels(showMessage = true) {
    if (modelHostBlockedByPreview()) {
      state.modelConnected = false;
      state.models = [];
      renderModelOptions([]);
      $('#modelConnectionBadge').textContent = t('operator.modelDisconnected');
      message($('#modelStatus'), 'operator.modelPreviewBlocked');
      renderModelCatalog();
      return;
    }
    let base;
    try { base = modelBase(); }
    catch {
      message($('#modelStatus'), 'operator.invalidModelHost');
      return;
    }
    setModelBusy(true);
    message($('#modelStatus'), 'operator.modelChecking');
    try {
      const response = await fetch(modelUrl('/api/tags'), { headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('http');
      const data = await response.json();
      state.modelConnected = true;
      state.models = Array.isArray(data.models) ? data.models.filter((model) => model && typeof model.name === 'string') : [];
      renderModelOptions(state.models);
      $('#modelConnectionBadge').textContent = t('operator.modelConnected');
      message($('#modelStatus'), state.models.length ? 'operator.modelsFound' : 'operator.noModelsFound');
      if (!showMessage && state.models.length) message($('#modelStatus'), 'operator.modelDownloaded');
    } catch {
      state.modelConnected = false;
      state.models = [];
      renderModelOptions([]);
      $('#modelConnectionBadge').textContent = t('operator.modelDisconnected');
      message($('#modelStatus'), 'operator.modelConnectionFailed');
    } finally {
      setModelBusy(false);
      renderModelCatalog();
    }
  }

  async function pullModel(name) {
    if (modelHostBlockedByPreview()) {
      message($('#modelStatus'), 'operator.modelPreviewBlocked');
      return;
    }
    let endpoint;
    try { endpoint = modelUrl('/api/pull'); }
    catch {
      message($('#modelStatus'), 'operator.invalidModelHost');
      return;
    }
    setModelBusy(true);
    message($('#modelStatus'), 'operator.modelDownloadStarting', { name });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/x-ndjson, application/json' },
        body: JSON.stringify({ name, stream: true }),
      });
      if (!response.ok) throw new Error('http');
      let pullSucceeded = false;
      if (!response.body?.getReader) {
        const data = await response.json();
        if (data.error) throw new Error('pull');
        pullSucceeded = data.status === 'success';
      } else {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let pending = '';
        while (true) {
          const { value, done } = await reader.read();
          pending += decoder.decode(value || new Uint8Array(), { stream: !done });
          const lines = pending.split('\n');
          pending = lines.pop() || '';
          for (const line of lines) {
            if (!line.trim()) continue;
            let update;
            try { update = JSON.parse(line); } catch { continue; }
            if (update.error) throw new Error('pull');
            if (update.status === 'success') {
              pullSucceeded = true;
              message($('#modelStatus'), 'operator.modelDownloadedNamed', { name });
            }
            else if (Number.isFinite(update.completed) && Number.isFinite(update.total) && update.total > 0) {
              message($('#modelStatus'), 'operator.modelDownloadProgress', { name, percent: Math.min(99, Math.round(update.completed / update.total * 100)) });
            } else if (typeof update.status === 'string') {
              message($('#modelStatus'), 'operator.modelDownloadStatus', { status: update.status });
            }
          }
          if (done) break;
        }
        if (pending.trim()) {
          try {
            const finalUpdate = JSON.parse(pending);
            if (finalUpdate.error) throw new Error('pull');
            if (finalUpdate.status === 'success') pullSucceeded = true;
          } catch (error) {
            if (error.message === 'pull') throw error;
          }
        }
      }
      if (!pullSucceeded) throw new Error('incomplete');
      message($('#modelStatus'), 'operator.modelDownloadedNamed', { name });
      await refreshModels(false);
      if (state.models.some((model) => model.name === name)) {
        $('#localModelSelect').value = name;
        $('#chatModeBadge').textContent = t('operator.localModelMode');
      }
    } catch {
      message($('#modelStatus'), 'operator.modelDownloadFailed');
    } finally {
      setModelBusy(false);
      renderModelCatalog();
    }
  }

  async function uploadModel(event) {
    event.preventDefault();
    if (modelHostBlockedByPreview()) {
      message($('#modelStatus'), 'operator.modelPreviewBlocked');
      return;
    }
    const file = $('#modelFile').files?.[0];
    if (!file) {
      message($('#modelStatus'), 'operator.chooseUploadFile');
      return;
    }
    let endpoint;
    try { endpoint = modelUrl('/api/models/import'); }
    catch {
      message($('#modelStatus'), 'operator.invalidModelHost');
      return;
    }
    setModelBusy(true);
    message($('#modelStatus'), 'operator.modelUploadStarting', { name: file.name });
    const form = new FormData();
    form.append('file', file, file.name);
    try {
      const response = await fetch(endpoint, { method: 'POST', body: form, headers: { Accept: 'application/json' } });
      let result = {};
      try { result = await response.json(); } catch { /* Show a friendly gateway error below. */ }
      if (!response.ok || result.error) throw new Error('upload');
      $('#modelFile').value = '';
      message($('#modelStatus'), 'operator.modelUploadComplete');
      await refreshModels(false);
    } catch {
      message($('#modelStatus'), 'operator.modelUploadFailed');
    } finally {
      setModelBusy(false);
      renderModelCatalog();
    }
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

  async function runSafeCommand(raw) {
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
      case 'api': {
        const bridge = (parts.shift() || '').toLowerCase();
        const route = parts.join(' ').trim();
        const prefix = bridge === 'termux' ? 'termux' : bridge === 'jin' ? 'jin' : '';
        if (!prefix || !route) {
          appendTerminal(t('operator.apiUsage'), 'terminal-error');
          break;
        }
        const base = $(`#${prefix}Url`).value.trim();
        if (!base) {
          appendTerminal(t('operator.apiNoBase', { bridge }), 'terminal-error');
          break;
        }
        let target;
        try {
          const origin = new URL(base).origin;
          target = new URL(route.startsWith('/') ? route : `/${route}`, origin);
          if (target.origin !== origin || !['http:', 'https:'].includes(target.protocol)) throw new Error('origin');
        } catch {
          appendTerminal(t('operator.invalidBridgeUrl'), 'terminal-error');
          break;
        }
        appendTerminal(t('operator.apiRequesting', { path: target.pathname }));
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 6500);
        try {
          const response = await fetch(target.href, { method: 'GET', headers: { Accept: 'application/json, text/plain' }, signal: controller.signal });
          const body = (await response.text()).slice(0, 1200);
          appendTerminal(t('operator.apiResponse', { status: response.status, body: body || t('operator.emptyApiResponse') }), response.ok ? 'output' : 'terminal-error');
        } catch {
          appendTerminal(t('operator.apiCallFailed'), 'terminal-error');
        } finally {
          window.clearTimeout(timer);
        }
        break;
      }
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

  $('#modelConnectionForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    await refreshModels();
  });
  $('#refreshModelsBtn').addEventListener('click', () => refreshModels());
  $('#localModelSelect').addEventListener('change', (event) => {
    if (event.currentTarget.value) $('#platformModelSelect').value = '';
    updateChatMode();
    message($('#modelStatus'), event.currentTarget.value ? 'operator.localModelSelected' : 'operator.modelsFound');
  });
  $('#platformModelSelect').addEventListener('change', (event) => {
    if (event.currentTarget.value) $('#localModelSelect').value = '';
    updateChatMode();
    message($('#platformAiStatus'), event.currentTarget.value ? 'operator.platformAiSelected' : 'operator.platformAiFound', { count: state.platformModels.length });
  });
  $('#refreshPlatformModelsBtn').addEventListener('click', refreshPlatformModels);
  $('#modelUploadForm').addEventListener('submit', uploadModel);
  $('#modelHost').addEventListener('input', () => {
    const configured = Boolean($('#modelHost').value.trim());
    const unavailable = modelHostBlockedByPreview();
    $('#refreshModelsBtn').disabled = !configured || state.modelBusy || unavailable;
    $('#uploadModelBtn').disabled = !configured || state.modelBusy || unavailable;
    renderModelCatalog();
  });
  renderModelCatalog();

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
      updateChatMode();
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
    const selectedModel = $('#localModelSelect').value;
    const platformModelId = $('#platformModelSelect').value;
    const platformModel = state.platformModels.find((model) => model.id === platformModelId);
    const send = $('#sendChatBtn');
    send.disabled = true;
    state.chatBusy = true;
    message($('#chatStatus'), platformModel ? 'operator.sendingPlatformRequest' : selectedModel ? 'operator.sendingLocalRequest' : endpoint ? 'operator.sendingRequest' : 'operator.demoReplying');
    try {
      if (platformModel) {
        const ai = window.miniappsAI;
        if (!ai?.callModel || !ai?.extractText) throw new Error('unavailable');
        const result = await ai.callModel({
          modelId: platformModel.id,
          messages: [
            { role: 'system', content: 'You are the AETHER orchestrator assistant. Help users plan and understand tasks. You have no tools or device access; never claim to run commands, operate agents, change repositories, or access external services.' },
            ...state.platformChatHistory.slice(-10),
            { role: 'user', content: text },
          ],
          timeoutMs: 45000,
        });
        const reply = ai.extractText(result).trim();
        if (!reply) throw new Error('empty');
        addChatLine('assistant', reply, t('operator.platformAiModelLabel', { name: platformModel.title }));
        state.platformChatHistory = [...state.platformChatHistory, { role: 'user', content: text }, { role: 'assistant', content: reply }].slice(-20);
        message($('#chatStatus'), 'operator.platformAiComplete');
        return;
      }
      if (!selectedModel && !endpoint) {
        await new Promise((resolve) => window.setTimeout(resolve, 350));
        addChatLine('assistant demo-reply', t('operator.demoReply', { count: state.agents.length }), t('operator.demoAssistant'));
        message($('#chatStatus'), 'operator.demoComplete');
        return;
      }
      const localModel = Boolean(selectedModel);
      const response = await fetch(localModel ? modelUrl('/api/chat') : endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(localModel
          ? { model: selectedModel, messages: [...state.chatHistory.slice(-10), { role: 'user', content: text }], stream: false }
          : { message: text, source: 'aether-browser-console' }),
      });
      let data = {};
      try { data = await response.json(); } catch { /* handled as a friendly service response below */ }
      if (!response.ok) throw new Error('http');
      const reply = [data.message?.content, data.content, data.answer, data.response].find((value) => typeof value === 'string' && value.trim());
      if (!reply) throw new Error('empty');
      addChatLine('assistant', reply, localModel ? t('operator.localModelLabel', { name: selectedModel }) : t('operator.orchestrator'));
      if (localModel) state.chatHistory = [...state.chatHistory, { role: 'user', content: text }, { role: 'assistant', content: reply }].slice(-20);
      message($('#chatStatus'), localModel ? 'operator.localModelComplete' : 'operator.apiComplete');
    } catch {
      message($('#chatStatus'), platformModel ? 'operator.platformAiRequestFailed' : 'operator.chatRequestFailed');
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
  refreshPlatformModels();
}
