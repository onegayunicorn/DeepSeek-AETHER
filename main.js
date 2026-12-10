import { initSourceImporter } from './repo-importer.js';
import { initOperatorConsole } from './operator-console.js';

const t = (key, values) => window.miniappI18n?.t(key, values) ?? key;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const state = { token: '', user: null, repo: null, branch: 'main', headSha: '', treeSha: '', installPrompt: null, busy: false };
let sourceImporter = null;
const apiBase = 'https://api.github.com';
const releasePaths = ['index.html', 'styles.css', 'main.js', 'repo-importer.js', 'operator-console.js', 'manifest.webmanifest', 'sw.js', 'icon.svg', 'miniapp.i18n.json', 'locales/en.json', 'README.md', 'termux-bridge.js'];
const workflowPath = '.github/workflows/pages.yml';

function setStatus(message, type = 'info') {
  const box = $('#publishStatus');
  box.hidden = false;
  box.textContent = message;
  box.className = `publish-status ${type}`;
}

function setBusy(value, message = '') {
  state.busy = value;
  ['connectBtn', 'pullBtn', 'pushBtn', 'pagesBtn', 'sourceScanBtn', 'sourceImportBtn'].forEach((id) => {
    const button = document.getElementById(id);
    if (button) button.disabled = id === 'connectBtn' ? value : value || !state.token;
  });
  if (message) setStatus(message, 'loading');
}

function repoParts() {
  const value = $('#repoInput').value.trim()
    .replace(/^https?:\/\/github\.com\//i, '')
    .replace(/\.git$/i, '')
    .replace(/^\/+|\/+$/g, '');
  const pieces = value.split('/');
  if (pieces.length !== 2 || pieces.some((part) => !/^[A-Za-z0-9_.-]+$/.test(part))) {
    throw new Error(t('github.invalidRepo'));
  }
  return { owner: pieces[0], name: pieces[1], full: `${pieces[0]}/${pieces[1]}` };
}

function apiUrl(path) {
  return `${apiBase}/repos/${encodeURIComponent(state.repo.owner)}/${encodeURIComponent(state.repo.name)}${path}`;
}

async function github(path, options = {}) {
  const response = await fetch(apiUrl(path), {
    ...options,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${state.token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
    },
  });
  let data = {};
  try { data = await response.json(); } catch { /* Some successful endpoints return no JSON. */ }
  if (!response.ok) {
    const detail = typeof data.message === 'string' ? data.message : t('github.requestFailed');
    throw new Error(`${response.status}: ${detail}`);
  }
  return data;
}

function updateConnectionUI(connected) {
  $('#repoState').textContent = connected
    ? t('github.connectedAs', { name: state.user?.login || '' })
    : t('github.disconnected');
  $('#pullBtn').disabled = !connected || state.busy;
  $('#pushBtn').disabled = !connected || state.busy;
  $('#pagesBtn').disabled = !connected || state.busy;
  sourceImporter?.setConnected(connected, state.busy);
  $('#connectBtn').textContent = connected ? t('github.disconnect') : t('github.connect');
  if (connected) {
    $('#repoLabel').textContent = state.repo.full;
    $('#repoLink').href = `https://github.com/${encodeURIComponent(state.repo.owner)}/${encodeURIComponent(state.repo.name)}`;
  }
}

function showPanel(name) {
  const panels = {
    matrix: '#matrixPanel',
    github: '#githubPanel',
    orchestrator: '#orchestratorPanel',
    agents: '#agentsPanel',
    terminal: '#terminalPanel',
  };
  Object.entries(panels).forEach(([key, selector]) => {
    $(selector).hidden = key !== name;
  });
  $$('.tab').forEach((tab) => {
    const active = tab.dataset.tab === name;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  $$('[data-workspace]').forEach((button) => {
    const active = button.dataset.workspace === name;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
}

function renderFileList(selector, paths) {
  const list = $(selector);
  if (!list) return;
  const items = paths.map((path) => {
    const row = document.createElement('li');
    row.textContent = path;
    return row;
  });
  list.replaceChildren(...items);
}

function renderMark(cell, supported, note = false) {
  const mark = document.createElement('span');
  mark.className = supported ? 'ok' : 'fail';
  mark.textContent = supported ? '✓' : '×';
  cell.replaceChildren(mark);
  if (note) {
    const foot = document.createElement('span');
    foot.className = 'note';
    foot.textContent = '[1]';
    foot.title = t('matrix.footnote');
    foot.setAttribute('aria-label', t('matrix.footnote'));
    cell.append(' ', foot);
  }
}

async function detectRuntime() {
  const adapterCheck = async () => {
    if (!navigator.gpu) return false;
    try { return Boolean(await navigator.gpu.requestAdapter()); }
    catch { return false; }
  };
  const hasWebGPU = await adapterCheck();
  const results = { cpu: true, webgpu: hasWebGPU, directml: false, cuda: false, coreml: false };
  $$('[data-backend]').forEach((row) => {
    const backend = row.dataset.backend;
    row.querySelectorAll('[data-supported]').forEach((cell) => renderMark(cell, cell.dataset.supported === 'true', cell.dataset.note === 'true'));
    const runtime = row.querySelector('.runtime-cell');
    if (backend === 'directml' || backend === 'cuda' || backend === 'coreml') {
      runtime.textContent = t('matrix.nativeUnavailable');
      runtime.className = 'runtime-cell runtime-unknown';
    } else {
      runtime.textContent = results[backend] ? t('matrix.available') : t('matrix.unavailable');
      runtime.className = `runtime-cell ${results[backend] ? 'runtime-yes' : 'runtime-no'}`;
    }
  });
  $('#runtimeSummary').textContent = hasWebGPU ? t('matrix.summaryWebGPU') : t('matrix.summaryCPU');
}

function makeWorkflow() {
  return [
    'name: Deploy AETHER to GitHub Pages',
    'on: [push, workflow_dispatch]',
    'permissions:',
    '  contents: read',
    '  pages: write',
    '  id-token: write',
    '  actions: read',
    'concurrency:',
    '  group: pages',
    '  cancel-in-progress: true',
    'jobs:',
    '  deploy:',
    '    environment:',
    '      name: github-pages',
    '      url: ${{ steps.deployment.outputs.page_url }}',
    '    runs-on: ubuntu-latest',
    '    steps:',
    '      - name: Checkout',
    '        uses: actions/checkout@v7',
    '        with:',
    '          ref: ${{ github.ref_name }}',
    '      - name: Configure Pages',
    '        uses: actions/configure-pages@v6',
    '      - name: Upload site',
    '        uses: actions/upload-pages-artifact@v5',
    '        with:',
    '          path: .',
    '      - name: Deploy',
    '        id: deployment',
    '        uses: actions/deploy-pages@v5',
  ].join('\n');
}

async function readReleaseFiles() {
  const files = [];
  for (const path of releasePaths) {
    const url = new URL(path, import.meta.url);
    let response;
    try {
      response = await fetch(url, { cache: 'no-store' });
    } catch (error) {
      throw new Error(t('github.fileReadNetworkFailed', {
        path,
        reason: error instanceof Error && error.message ? error.message : t('github.networkUnavailable'),
      }));
    }
    if (!response.ok) {
      throw new Error(t('github.fileReadFailed', { path, status: response.status }));
    }
    let content;
    try {
      content = await response.text();
    } catch {
      throw new Error(t('github.fileReadBodyFailed', { path }));
    }
    files.push({ path, content });
  }
  files.push({ path: workflowPath, content: makeWorkflow() });
  files.push({ path: '.nojekyll', content: '' });
  return files;
}

async function pullRepository() {
  state.repo = repoParts();
  setBusy(true, t('github.pulling'));
  try {
    const [repo, branch] = await Promise.all([
      github(''),
      github(`/branches/${encodeURIComponent($('#branchInput').value.trim() || 'main')}`),
    ]);
    state.branch = $('#branchInput').value.trim() || 'main';
    state.headSha = branch.commit.sha;
    state.treeSha = branch.commit.commit.tree.sha;
    const tree = await github(`/git/trees/${encodeURIComponent(state.treeSha)}?recursive=1`);
    const files = (tree.tree || []).filter((item) => item.type === 'blob');
    renderFileList('#remoteFiles', files.map((item) => item.path));
    $('#remoteFilesPanel').hidden = false;
    setStatus(t('github.pullSuccess', { branch: state.branch, count: files.length, sha: state.headSha.slice(0, 7) }), 'success');
    $('#repoLabel').textContent = repo.full_name || state.repo.full;
    $('#repoLink').href = repo.html_url || `https://github.com/${state.repo.full}`;
  } catch (error) {
    setStatus(t('github.actionError', { message: error.message }), 'error');
  } finally { setBusy(false); }
}

async function publishCommit() {
  state.repo = repoParts();
  state.branch = $('#branchInput').value.trim() || 'main';
  setBusy(true, t('github.preparing'));
  try {
    const branch = await github(`/branches/${encodeURIComponent(state.branch)}`);
    const parentSha = branch.commit.sha;
    const baseTree = branch.commit.commit.tree.sha;
    const files = await readReleaseFiles();
    const entries = [];
    for (const file of files) {
      const blob = await github('/git/blobs', { method: 'POST', body: JSON.stringify({ content: file.content, encoding: 'utf-8' }) });
      entries.push({ path: file.path, mode: '100644', type: 'blob', sha: blob.sha });
    }
    const tree = await github('/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: baseTree, tree: entries }) });
    const commit = await github('/git/commits', { method: 'POST', body: JSON.stringify({
      message: 'Publish AETHER release console and GitHub Pages workflow',
      tree: tree.sha,
      parents: [parentSha],
    }) });
    await github(`/git/refs/heads/${encodeURIComponent(state.branch)}`, { method: 'PATCH', body: JSON.stringify({ sha: commit.sha, force: false }) });
    state.headSha = commit.sha;
    $('#commitLink').href = commit.html_url;
    $('#publishResult').hidden = false;
    setStatus(t('github.pushSuccess', { count: files.length, sha: commit.sha.slice(0, 7) }), 'success');
    await updatePagesLink();
  } catch (error) {
    setStatus(t('github.actionError', { message: error.message }), 'error');
  } finally { setBusy(false); }
}

function siteUrl() {
  const owner = state.repo.owner;
  const name = state.repo.name;
  return name.toLowerCase() === `${owner.toLowerCase()}.github.io`
    ? `https://${owner}.github.io/`
    : `https://${owner}.github.io/${name}/`;
}

async function updatePagesLink() {
  const url = siteUrl();
  const link = $('#pagesLink');
  link.href = url;
  link.textContent = url;
}

async function setupPages() {
  state.repo = repoParts();
  setBusy(true, t('github.pagesSettingUp'));
  try {
    let pages;
    try {
      pages = await github('/pages');
      if (pages.build_type !== 'workflow') {
        pages = await github('/pages', { method: 'PUT', body: JSON.stringify({ build_type: 'workflow' }) });
      }
    } catch (error) {
      if (!String(error.message).startsWith('404')) throw error;
      pages = await github('/pages', { method: 'POST', body: JSON.stringify({ build_type: 'workflow' }) });
    }
    await updatePagesLink();
    $('#publishResult').hidden = false;
    setStatus(t('github.pagesSuccess', { url: pages.html_url || siteUrl() }), 'success');
  } catch (error) {
    setStatus(t('github.pagesError', { message: error.message }), 'error');
  } finally { setBusy(false); }
}

async function connect(event) {
  event.preventDefault();
  if (state.token) {
    state.token = '';
    state.user = null;
    updateConnectionUI(false);
    setStatus(t('github.disconnectedNotice'), 'info');
    return;
  }
  const token = $('#tokenInput').value.trim();
  if (!token) { setStatus(t('github.tokenRequired'), 'error'); return; }
  setBusy(true, t('github.connecting'));
  try {
    const repo = repoParts();
    const response = await fetch(`${apiBase}/user`, { headers: {
      Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28',
    } });
    const user = await response.json();
    if (!response.ok) throw new Error(`${response.status}: ${user.message || t('github.authFailed')}`);
    state.token = token;
    state.user = user;
    state.repo = repo;
    updateConnectionUI(true);
    $('#tokenInput').value = '';
    setStatus(t('github.connectedNotice', { name: user.login }), 'success');
  } catch (error) {
    setStatus(t('github.actionError', { message: error.message }), 'error');
  } finally { setBusy(false); updateConnectionUI(Boolean(state.token)); }
}

function initPWA() {
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('sw.js').catch(() => {
      const summary = $('#runtimeSummary');
      if (summary) summary.textContent = t('app.offlineFallback');
    });
  }
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    state.installPrompt = event;
    $('#installBtn').hidden = false;
  });
  window.addEventListener('appinstalled', () => {
    state.installPrompt = null;
    $('#installBtn').hidden = true;
  });
  $('#installBtn').addEventListener('click', async () => {
    if (!state.installPrompt) return;
    try {
      state.installPrompt.prompt();
      await state.installPrompt.userChoice;
    } catch { /* The browser owns the install prompt lifecycle. */ }
    state.installPrompt = null;
    $('#installBtn').hidden = true;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  sourceImporter = initSourceImporter({
    t,
    getToken: () => state.token,
    getTarget: () => { state.repo = repoParts(); return state.repo; },
    getBranch: () => $('#branchInput').value.trim() || 'main',
    setBusy,
    setStatus,
    onCommit: (commit) => {
      state.headSha = commit.sha;
      $('#sourceCommitLink').href = commit.html_url;
      $('#sourceCommitResult').hidden = false;
    },
  });
  initOperatorConsole({ showPanel });
  showPanel('matrix');
  updateConnectionUI(false);
  renderFileList('#pendingFiles', [...releasePaths, workflowPath, '.nojekyll']);
  $$('.tab').forEach((tab) => tab.addEventListener('click', () => showPanel(tab.dataset.tab)));
  $('#refreshDetection').addEventListener('click', () => { detectRuntime().catch(() => { $('#runtimeSummary').textContent = t('matrix.detectError'); }); });
  $('#connectForm').addEventListener('submit', connect);
  $('#pullBtn').addEventListener('click', pullRepository);
  $('#pushBtn').addEventListener('click', publishCommit);
  $('#pagesBtn').addEventListener('click', setupPages);
  $('#repoInput').addEventListener('change', () => {
    try {
      const repo = repoParts();
      $('#repoLabel').textContent = repo.full;
      $('#repoLink').href = `https://github.com/${repo.full}`;
      if (state.token) state.repo = repo;
    } catch { /* Validation is surfaced when the user runs an action. */ }
  });
  detectRuntime().catch(() => { $('#runtimeSummary').textContent = t('matrix.detectError'); });
  initPWA();
});