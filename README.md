# AETHER Orchestrator Console

A lightweight browser console for checking runtime capabilities, chatting with Miniapps AI, Ollama, or a configured API, managing agent profiles, testing read-only bridges, and publishing the site to GitHub Pages.

## What it does

- Reports browser CPU/WebGPU availability; it does not claim native CUDA, DirectML, or CoreML access.
- Offers hosted Miniapps AI chat models when they are available to the signed-in account, plus optional Ollama and custom API routes.
- Stores agent profiles in this browser. Marking an agent as running does not launch a background process.
- Includes a safe browser command palette. Bridge calls are read-only `GET` requests; arbitrary shell commands are not supported.
- Publishes the site and a GitHub Pages workflow using a fine-grained GitHub token held only in memory for the current tab.

## GitHub Pages

1. Publish the app files to your repository's chosen branch.
2. In the console, open **GitHub publish**, connect a fine-grained token scoped to that repository, and choose the branch.
3. Use **Set up Pages** if needed, then **Commit and push** to publish the app and workflow.
4. Run the Pages workflow from the branch after the workflow file has been pushed. The workflow checks out the branch name, not an ephemeral event commit SHA.

Review every file and permission before committing. Imported repositories are stored under `vendor/integrated-sources/` as source snapshots; their workflows are not activated automatically.

## Optional Termux read-only bridge

The included `termux-bridge.js` is a small Node.js companion for Android Termux. It binds to `127.0.0.1` only and exposes three read-only endpoints: `/health`, `/status`, and `/battery`. It never accepts a command or executes user-provided input.

### Install and start

1. Install **Termux** and the **Termux:API** companion app from the same trusted distribution source. Open Termux:API once and grant the Android permission when prompted.
2. In Termux, install the required packages:

   ```sh
   pkg update
   pkg install nodejs-lts termux-api curl
   ```

3. Download the bridge from the repository branch you published (replace the branch if yours is not `main`):

   ```sh
   curl -L -o termux-bridge.js https://raw.githubusercontent.com/onegayunicorn/DeepSeek-AETHER/main/termux-bridge.js
   ```

4. Set `AETHER_ALLOWED_ORIGIN` to the exact origin of your AETHER site (scheme and hostname only; no path or trailing slash), then start it. For the default project site:

   ```sh
   AETHER_ALLOWED_ORIGIN="https://onegayunicorn.github.io" node termux-bridge.js
   ```

   If you publish under a different owner/domain, use that site's origin instead. Keep Termux open while using the bridge.

5. In AETHER's **Terminal** page, set the Termux bridge URL to `http://127.0.0.1:8787`, leave the health path as `/health`, and choose **Test connection**. In the safe terminal, try `api termux /status` or `api termux /battery`.

### Browser and security notes

- A successful health check confirms reachability only. The battery endpoint requires Termux:API, its companion app, and Android permission.
- A browser may block an HTTPS GitHub Pages site from reaching a plain-HTTP localhost service due to mixed-content, local-network, or preview Content Security Policy rules. CORS permission alone cannot override those browser policies. Use only a trusted browser setup that explicitly permits local access; do not expose this bridge to the public internet or bind it to `0.0.0.0`.
- The bridge allows only the exact configured site origin. Restart it after changing the origin. Do not use a wildcard origin.
- This app and bridge do not provide a general Termux shell or remote command execution.

## Local development

Serve the project directory through a local web server (rather than opening `index.html` as a file) so module loading and the service worker can work. Hosted Miniapps AI features require the platform runtime. Local Ollama and bridge access depend on the browser's network and CORS policies.
