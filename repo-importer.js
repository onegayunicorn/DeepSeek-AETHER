const SOURCES = [
  { owner: 'onegayunicorn', name: 'ai-orchestration-deepseek-integration-onegayunicorn' },
  { owner: 'onegayunicorn', name: 'aether-ai-pipeline' },
  { owner: 'onegayunicorn', name: 'autonomous-orchestrator' },
  { owner: 'onegayunicorn', name: 'aether-userland-package' },
  { owner: 'onegayunicorn', name: 'deepseek-v4-sovereign' },
  { owner: 'onegayunicorn', name: 'gemma-ai' },
];
const API = 'https://api.github.com';
const ROOT = 'vendor/integrated-sources';
const MAX_FILE_BYTES = 25 * 1024 * 1024;

export function initSourceImporter({ t, getToken, getTarget, getBranch, setBusy, setStatus, onCommit }) {
  const state = { records: [], skipped: [], connected: false, busy: false };
  const scanButton = document.querySelector('#sourceScanBtn');
  const importButton = document.querySelector('#sourceImportBtn');
  const summary = document.querySelector('#sourceSummary');
  const fileList = document.querySelector('#sourceFiles');
  const skippedList = document.querySelector('#sourceSkipped');
  const skippedPanel = document.querySelector('#sourceSkippedPanel');

  async function request(url, options = {}) {
    const headers = {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
    };
    let response;
    try {
      response = await fetch(url, { ...options, headers });
    } catch {
      throw new Error(t('github.networkError'));
    }
    let data = {};
    try { data = await response.json(); } catch { /* Keep a friendly fallback for non-JSON errors. */ }
    if (!response.ok) {
      const reason = typeof data.message === 'string' ? data.message : t('github.requestFailed');
      throw new Error(`${response.status}: ${reason}`);
    }
    return data;
  }

  function selectedSources() {
    return SOURCES.filter((source) => {
      const input = document.querySelector(`[data-source="${source.name}"]`);
      return input?.checked;
    });
  }

  function renderManifest(records, skipped) {
    const previewLimit = 160;
    fileList.replaceChildren();
    for (const file of records.slice(0, previewLimit)) {
      const item = document.createElement('li');
      item.textContent = file.destination;
      fileList.append(item);
    }
    if (records.length > previewLimit) {
      const more = document.createElement('li');
      more.textContent = t('github.manifestMore', { count: records.length - previewLimit });
      fileList.append(more);
    }
    skippedList.replaceChildren();
    for (const item of skipped.slice(0, 60)) {
      const row = document.createElement('li');
      row.textContent = item;
      skippedList.append(row);
    }
    skippedPanel.hidden = skipped.length === 0;
    summary.textContent = t('github.manifestSummary', {
      repos: new Set(records.map((file) => file.source)).size,
      files: records.length,
      skipped: skipped.length,
    });
  }

  function setConnected(connected, busy = false) {
    state.connected = connected;
    state.busy = busy;
    scanButton.disabled = !connected || busy;
    importButton.disabled = !connected || busy || state.records.length === 0;
  }

  async function scan() {
    if (!getToken()) { setStatus(t('github.tokenRequired'), 'error'); return; }
    const selected = selectedSources();
    if (!selected.length) { setStatus(t('github.selectSource'), 'error'); return; }
    state.records = [];
    state.skipped = [];
    setConnected(true, true);
    setBusy(true, t('github.scanningSources', { count: selected.length }));
    const failures = [];
    try {
      for (const source of selected) {
        const base = `${API}/repos/${encodeURIComponent(source.owner)}/${encodeURIComponent(source.name)}`;
        try {
          const metadata = await request(base);
          const branch = metadata.default_branch;
          if (!branch) throw new Error(t('github.noDefaultBranch'));
          const treeData = await request(`${base}/git/trees/${encodeURIComponent(branch)}?recursive=1`);
          if (treeData.truncated) state.skipped.push(`${source.name}: ${t('github.treeTruncated')}`);
          for (const entry of treeData.tree || []) {
            if (entry.type === 'commit') {
              state.skipped.push(`${source.name}/${entry.path}: ${t('github.submoduleSkipped')}`);
              continue;
            }
            if (entry.type !== 'blob') continue;
            const relativePath = String(entry.path || '');
            if (!relativePath || relativePath.startsWith('/') || relativePath.split('/').includes('..')) {
              state.skipped.push(`${source.name}/${relativePath}: ${t('github.unsafePathSkipped')}`);
              continue;
            }
            if (Number(entry.size || 0) > MAX_FILE_BYTES) {
              state.skipped.push(`${source.name}/${relativePath}: ${t('github.fileTooLarge')}`);
              continue;
            }
            state.records.push({
              source: source.name,
              sourceOwner: source.owner,
              sourceBranch: branch,
              path: relativePath,
              destination: `${ROOT}/${source.name}/${relativePath}`,
              sha: entry.sha,
              size: Number(entry.size || 0),
              mode: ['100644', '100755', '120000'].includes(entry.mode) ? entry.mode : '100644',
            });
          }
        } catch (error) {
          failures.push(`${source.name}: ${error.message}`);
        }
      }
      state.records.sort((a, b) => a.destination.localeCompare(b.destination));
      renderManifest(state.records, state.skipped);
      if (!state.records.length) {
        setStatus(failures.length ? t('github.sourceScanFailed', { message: failures.join(' · ') }) : t('github.noSourceFiles'), 'error');
      } else {
        const message = t('github.scanSuccess', { repos: new Set(state.records.map((file) => file.source)).size, files: state.records.length });
        setStatus(failures.length ? `${message} ${t('github.partialScan', { message: failures.join(' · ') })}` : message, failures.length ? 'info' : 'success');
      }
    } catch (error) {
      setStatus(t('github.actionError', { message: error.message }), 'error');
    } finally {
      setBusy(false);
      setConnected(Boolean(getToken()), false);
    }
  }

  async function importSources() {
    if (!getToken()) { setStatus(t('github.tokenRequired'), 'error'); return; }
    if (!state.records.length) { setStatus(t('github.scanFirst'), 'error'); return; }
    let target;
    try { target = getTarget(); }
    catch (error) { setStatus(error.message, 'error'); return; }
    const branchName = getBranch();
    if (!branchName) { setStatus(t('github.branchRequired'), 'error'); return; }
    setConnected(true, true);
    setBusy(true, t('github.importStarting', { count: state.records.length }));
    try {
      const api = `${API}/repos/${encodeURIComponent(target.owner)}/${encodeURIComponent(target.name)}`;
      const branch = await request(`${api}/branches/${encodeURIComponent(branchName)}`);
      const parentSha = branch.commit.sha;
      const baseTree = branch.commit.commit.tree.sha;
      const entries = [];
      const concurrency = 3;
      let completed = 0;
      for (let start = 0; start < state.records.length; start += concurrency) {
        const batch = state.records.slice(start, start + concurrency);
        const created = await Promise.all(batch.map(async (file) => {
          const sourceBase = `${API}/repos/${encodeURIComponent(file.sourceOwner)}/${encodeURIComponent(file.source)}`;
          const sourceBlob = await request(`${sourceBase}/git/blobs/${encodeURIComponent(file.sha)}`);
          if (sourceBlob.encoding !== 'base64' || typeof sourceBlob.content !== 'string') {
            throw new Error(t('github.blobUnavailable', { path: file.destination }));
          }
          const blob = await request(`${api}/git/blobs`, {
            method: 'POST',
            body: JSON.stringify({ content: sourceBlob.content.replace(/\s/g, ''), encoding: 'base64' }),
          });
          completed += 1;
          if (completed % 10 === 0 || completed === state.records.length) {
            setStatus(t('github.importProgress', { done: completed, total: state.records.length }), 'loading');
          }
          return { path: file.destination, mode: file.mode, type: 'blob', sha: blob.sha };
        }));
        entries.push(...created);
      }
      const tree = await request(`${api}/git/trees`, {
        method: 'POST',
        body: JSON.stringify({ base_tree: baseTree, tree: entries }),
      });
      const commit = await request(`${api}/git/commits`, {
        method: 'POST',
        body: JSON.stringify({
          message: t('github.importCommitMessage', { count: state.records.length }),
          tree: tree.sha,
          parents: [parentSha],
        }),
      });
      await request(`${api}/git/refs/heads/${encodeURIComponent(branchName)}`, {
        method: 'PATCH',
        body: JSON.stringify({ sha: commit.sha, force: false }),
      });
      onCommit(commit, state.records.length);
      setStatus(t('github.importSuccess', { count: state.records.length, sha: commit.sha.slice(0, 7) }), 'success');
    } catch (error) {
      setStatus(t('github.actionError', { message: error.message }), 'error');
    } finally {
      setBusy(false);
      setConnected(Boolean(getToken()), false);
    }
  }

  scanButton.addEventListener('click', scan);
  importButton.addEventListener('click', importSources);
  document.querySelectorAll('[data-source]').forEach((input) => input.addEventListener('change', () => {
    state.records = [];
    state.skipped = [];
    fileList.replaceChildren();
    skippedList.replaceChildren();
    skippedPanel.hidden = true;
    summary.textContent = t('github.scanNeeded');
    importButton.disabled = true;
  }));
  summary.textContent = t('github.scanNeeded');
  setConnected(false, false);
  return { setConnected };
}
