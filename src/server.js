const http = require('http');
const fs = require('fs');
const path = require('path');
const chokidar = require('chokidar');
const { WebSocketServer } = require('ws');
// open is ESM only, use dynamic import
let openBrowser;
async function getOpen() {
  if (!openBrowser) {
    openBrowser = (await import('open')).default;
  }
  return openBrowser;
}
const MarkdownRenderer = require('./renderer');

class MarkdownPreviewServer {
  constructor(options) {
    this.filePath = options.filePath;
    this.port = options.port || 3456;
    this.openBrowser = options.openBrowser !== false;
    this.theme = options.theme || 'github';
    this.watch = options.watch !== false;
    this.server = null;
    this.wss = null;
    this.watcher = null;
    this.renderer = new MarkdownRenderer();
  }

  async start() {
    await this.createServer();
    await this.startWebSocket();
    
    if (this.watch) {
      this.setupWatcher();
    }
    
    this.server.listen(this.port, async () => {
      const url = `http://localhost:${this.port}`;
      console.log(`🚀 Markdown preview server running at ${url}`);
      console.log(`📄 Previewing: ${this.filePath}`);
      console.log(`🎨 Theme: ${this.theme}`);
      console.log(`👀 Watching: ${this.watch ? 'Enabled' : 'Disabled'}`);
      console.log('');
      console.log('Press Ctrl+C to stop');
      
      if (this.openBrowser) {
        const openFn = await getOpen();
        openFn(url);
      }
    });

    process.on('SIGINT', () => this.stop());
  }

  createServer() {
    return new Promise((resolve) => {
      this.server = http.createServer((req, res) => {
        this.handleRequest(req, res);
      });
      resolve();
    });
  }

  handleRequest(req, res) {
    const url = req.url;
    
    if (url === '/') {
      this.servePreview(res);
    } else if (url === '/api/content') {
      this.serveContent(res);
    } else if (url === '/api/themes') {
      this.serveThemes(res);
    } else {
      res.writeHead(404);
      res.end('Not Found');
    }
  }

  servePreview(res) {
    const content = this.renderHTML();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(content);
  }

  serveContent(res) {
    try {
      const markdown = fs.readFileSync(this.filePath, 'utf-8');
      const html = this.renderer.render(markdown);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ html, timestamp: Date.now() }));
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: error.message }));
    }
  }

  serveThemes(res) {
    const themes = this.renderer.getAvailableThemes();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ themes }));
  }

  startWebSocket() {
    return new Promise((resolve) => {
      this.wss = new WebSocketServer({ server: this.server });
      
      this.wss.on('connection', (ws) => {
        console.log('🔌 Client connected');
        
        ws.on('close', () => {
          console.log('🔌 Client disconnected');
        });
      });
      
      resolve();
    });
  }

  setupWatcher() {
    this.watcher = chokidar.watch(this.filePath, {
      ignoreInitial: true,
      awaitWriteFinish: {
        stabilityThreshold: 100,
        pollInterval: 100
      }
    });

    this.watcher.on('change', () => {
      console.log('📝 File changed, reloading...');
      this.broadcastReload();
    });

    this.watcher.on('error', (error) => {
      console.error('Watcher error:', error);
    });
  }

  broadcastReload() {
    if (!this.wss) return;
    
    this.wss.clients.forEach((client) => {
      if (client.readyState === 1) {
        client.send(JSON.stringify({ type: 'reload', timestamp: Date.now() }));
      }
    });
  }

  renderHTML() {
    const css = this.renderer.getThemeCSS(this.theme);
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MDPreview - ${path.basename(this.filePath)}</title>
  <style>${css}</style>
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
    }
    .preview-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 40px 20px;
    }
    .toolbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: #f6f8fa;
      border-bottom: 1px solid #d0d7de;
      padding: 8px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      z-index: 100;
    }
    .toolbar-title {
      font-size: 14px;
      font-weight: 600;
      color: #24292f;
    }
    .toolbar-status {
      font-size: 12px;
      color: #656d76;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #3fb950;
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    .preview-content {
      margin-top: 50px;
    }
    .theme-selector {
      padding: 4px 8px;
      border: 1px solid #d0d7de;
      border-radius: 6px;
      font-size: 12px;
      background: white;
      cursor: pointer;
    }
    .reload-indicator {
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #0969da;
      color: white;
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 12px;
      opacity: 0;
      transition: opacity 0.3s;
      pointer-events: none;
    }
    .reload-indicator.show {
      opacity: 1;
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <div class="toolbar-title">📝 MDPreview - ${path.basename(this.filePath)}</div>
    <div class="toolbar-status">
      <span class="status-dot"></span>
      <span>Live Reload Active</span>
      <select class="theme-selector" id="themeSelector">
        <option value="github" ${this.theme === 'github' ? 'selected' : ''}>GitHub</option>
        <option value="dark" ${this.theme === 'dark' ? 'selected' : ''}>Dark</option>
        <option value="light" ${this.theme === 'light' ? 'selected' : ''}>Light</option>
      </select>
    </div>
  </div>
  <div class="preview-container">
    <div class="preview-content" id="content"></div>
  </div>
  <div class="reload-indicator" id="reloadIndicator">🔄 Reloading...</div>
  <script>
    const contentEl = document.getElementById('content');
    const reloadIndicator = document.getElementById('reloadIndicator');
    const themeSelector = document.getElementById('themeSelector');
    
    async function loadContent() {
      try {
        const response = await fetch('/api/content');
        const data = await response.json();
        if (data.html) {
          contentEl.innerHTML = data.html;
          updateHeadingAnchors();
        }
      } catch (error) {
        console.error('Failed to load content:', error);
      }
    }
    
    function updateHeadingAnchors() {
      document.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(heading => {
        if (heading.id) {
          const anchor = document.createElement('a');
          anchor.href = '#' + heading.id;
          anchor.className = 'anchor';
          anchor.innerHTML = '🔗';
          anchor.style.marginLeft = '8px';
          anchor.style.textDecoration = 'none';
          anchor.style.opacity = '0';
          anchor.style.transition = 'opacity 0.2s';
          heading.appendChild(anchor);
          heading.addEventListener('mouseenter', () => anchor.style.opacity = '1');
          heading.addEventListener('mouseleave', () => anchor.style.opacity = '0');
        }
      });
    }
    
    function showReloadIndicator() {
      reloadIndicator.classList.add('show');
      setTimeout(() => reloadIndicator.classList.remove('show'), 1500);
    }
    
    // WebSocket connection
    const ws = new WebSocket('ws://localhost:${this.port}');
    
    ws.onopen = () => {
      console.log('WebSocket connected');
    };
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'reload') {
        showReloadIndicator();
        loadContent();
      }
    };
    
    ws.onclose = () => {
      console.log('WebSocket disconnected');
    };
    
    // Theme selector
    themeSelector.addEventListener('change', (e) => {
      const theme = e.target.value;
      fetch('/api/themes')
        .then(r => r.json())
        .then(data => {
          // Theme switching logic would go here
          console.log('Theme changed to:', theme);
        });
    });
    
    // Initial load
    loadContent();
  </script>
</body>
</html>`;
  }

  stop() {
    console.log('\n👋 Stopping server...');
    
    if (this.watcher) {
      this.watcher.close();
    }
    
    if (this.wss) {
      this.wss.close();
    }
    
    if (this.server) {
      this.server.close(() => {
        process.exit(0);
      });
    } else {
      process.exit(0);
    }
  }
}

module.exports = MarkdownPreviewServer;
