const { marked } = require('marked');
const { gfmHeadingId } = require('marked-gfm-heading-id');
const { markedHighlight } = require('marked-highlight');
const hljs = require('highlight.js');

class MarkdownRenderer {
  constructor() {
    this.setupMarked();
  }

  setupMarked() {
    marked.use(gfmHeadingId());
    marked.use(markedHighlight({
      langPrefix: 'hljs language-',
      highlight: (code, lang) => {
        const language = hljs.getLanguage(lang) ? lang : 'plaintext';
        return hljs.highlight(code, { language }).value;
      }
    }));
    
    marked.setOptions({
      gfm: true,
      breaks: true,
      headerIds: true,
      mangle: false
    });
  }

  render(markdown) {
    try {
      return marked.parse(markdown);
    } catch (error) {
      console.error('Render error:', error);
      return `<p style="color: red;">Error rendering markdown: ${error.message}</p>`;
    }
  }

  getAvailableThemes() {
    return ['github', 'dark', 'light'];
  }

  getThemeCSS(theme) {
    const themes = {
      github: this.getGitHubTheme(),
      dark: this.getDarkTheme(),
      light: this.getLightTheme()
    };
    return themes[theme] || themes.github;
  }

  getGitHubTheme() {
    return `
      .preview-content {
        color: #24292f;
        line-height: 1.6;
        word-wrap: break-word;
      }
      .preview-content h1, .preview-content h2, .preview-content h3,
      .preview-content h4, .preview-content h5, .preview-content h6 {
        margin-top: 24px;
        margin-bottom: 16px;
        font-weight: 600;
        line-height: 1.25;
        color: #1f2328;
      }
      .preview-content h1 { font-size: 2em; border-bottom: 1px solid #d0d7de; padding-bottom: 0.3em; }
      .preview-content h2 { font-size: 1.5em; border-bottom: 1px solid #d0d7de; padding-bottom: 0.3em; }
      .preview-content h3 { font-size: 1.25em; }
      .preview-content p { margin-top: 0; margin-bottom: 16px; }
      .preview-content a { color: #0969da; text-decoration: none; }
      .preview-content a:hover { text-decoration: underline; }
      .preview-content code {
        padding: 0.2em 0.4em;
        margin: 0;
        font-size: 85%;
        background-color: rgba(175, 184, 193, 0.2);
        border-radius: 6px;
        font-family: ui-monospace, SFMono-Regular, 'SF Mono', Consolas, monospace;
      }
      .preview-content pre {
        padding: 16px;
        overflow: auto;
        font-size: 85%;
        line-height: 1.45;
        background-color: #f6f8fa;
        border-radius: 6px;
        margin-bottom: 16px;
      }
      .preview-content pre code {
        display: inline;
        padding: 0;
        margin: 0;
        overflow: visible;
        line-height: inherit;
        word-wrap: normal;
        background-color: transparent;
        border: 0;
      }
      .preview-content ul, .preview-content ol {
        margin-top: 0;
        margin-bottom: 16px;
        padding-left: 2em;
      }
      .preview-content li + li { margin-top: 0.25em; }
      .preview-content blockquote {
        margin: 0 0 16px;
        padding: 0 1em;
        color: #656d76;
        border-left: 0.25em solid #d0d7de;
      }
      .preview-content table {
        border-spacing: 0;
        border-collapse: collapse;
        margin-bottom: 16px;
        width: 100%;
        overflow: auto;
        display: block;
      }
      .preview-content table th, .preview-content table td {
        padding: 6px 13px;
        border: 1px solid #d0d7de;
      }
      .preview-content table tr:nth-child(2n) {
        background-color: #f6f8fa;
      }
      .preview-content img {
        max-width: 100%;
        box-sizing: content-box;
        background-color: #ffffff;
      }
      .preview-content hr {
        height: 0.25em;
        padding: 0;
        margin: 24px 0;
        background-color: #d0d7de;
        border: 0;
      }
      .hljs {
        display: block;
        overflow-x: auto;
        padding: 0.5em;
        color: #24292e;
        background: #f6f8fa;
      }
      .hljs-keyword, .hljs-selector-tag, .hljs-subst { color: #d73a49; font-weight: bold; }
      .hljs-number, .hljs-literal, .hljs-variable, .hljs-template-variable, .hljs-tag .hljs-attr { color: #005cc5; }
      .hljs-string, .hljs-doctag { color: #032f62; }
      .hljs-title, .hljs-section, .hljs-selector-id { color: #6f42c1; font-weight: bold; }
      .hljs-type, .hljs-class .hljs-title { color: #458; font-weight: bold; }
      .hljs-tag, .hljs-name, .hljs-attribute { color: #000080; font-weight: normal; }
      .hljs-regexp, .hljs-link { color: #009926; }
      .hljs-symbol, .hljs-bullet { color: #990073; }
      .hljs-built_in, .hljs-builtin-name { color: #0086b3; }
      .hljs-meta { color: #999; font-weight: bold; }
      .hljs-deletion { background: #fdd; }
      .hljs-addition { background: #dfd; }
      .hljs-emphasis { font-style: italic; }
      .hljs-strong { font-weight: bold; }
    `;
  }

  getDarkTheme() {
    return `
      body { background-color: #0d1117; }
      .preview-content {
        color: #c9d1d9;
        line-height: 1.6;
        word-wrap: break-word;
      }
      .preview-content h1, .preview-content h2, .preview-content h3,
      .preview-content h4, .preview-content h5, .preview-content h6 {
        margin-top: 24px;
        margin-bottom: 16px;
        font-weight: 600;
        line-height: 1.25;
        color: #f0f6fc;
      }
      .preview-content h1 { font-size: 2em; border-bottom: 1px solid #30363d; padding-bottom: 0.3em; }
      .preview-content h2 { font-size: 1.5em; border-bottom: 1px solid #30363d; padding-bottom: 0.3em; }
      .preview-content h3 { font-size: 1.25em; }
      .preview-content p { margin-top: 0; margin-bottom: 16px; }
      .preview-content a { color: #58a6ff; text-decoration: none; }
      .preview-content a:hover { text-decoration: underline; }
      .preview-content code {
        padding: 0.2em 0.4em;
        margin: 0;
        font-size: 85%;
        background-color: rgba(110, 118, 129, 0.4);
        border-radius: 6px;
        font-family: ui-monospace, SFMono-Regular, 'SF Mono', Consolas, monospace;
      }
      .preview-content pre {
        padding: 16px;
        overflow: auto;
        font-size: 85%;
        line-height: 1.45;
        background-color: #161b22;
        border-radius: 6px;
        margin-bottom: 16px;
      }
      .preview-content pre code {
        display: inline;
        padding: 0;
        margin: 0;
        overflow: visible;
        line-height: inherit;
        word-wrap: normal;
        background-color: transparent;
        border: 0;
      }
      .preview-content ul, .preview-content ol {
        margin-top: 0;
        margin-bottom: 16px;
        padding-left: 2em;
      }
      .preview-content li + li { margin-top: 0.25em; }
      .preview-content blockquote {
        margin: 0 0 16px;
        padding: 0 1em;
        color: #8b949e;
        border-left: 0.25em solid #30363d;
      }
      .preview-content table {
        border-spacing: 0;
        border-collapse: collapse;
        margin-bottom: 16px;
        width: 100%;
        overflow: auto;
        display: block;
      }
      .preview-content table th, .preview-content table td {
        padding: 6px 13px;
        border: 1px solid #30363d;
      }
      .preview-content table tr:nth-child(2n) {
        background-color: #161b22;
      }
      .preview-content img {
        max-width: 100%;
        box-sizing: content-box;
        background-color: #0d1117;
      }
      .preview-content hr {
        height: 0.25em;
        padding: 0;
        margin: 24px 0;
        background-color: #30363d;
        border: 0;
      }
      .hljs {
        display: block;
        overflow-x: auto;
        padding: 0.5em;
        color: #c9d1d9;
        background: #161b22;
      }
      .hljs-keyword, .hljs-selector-tag, .hljs-subst { color: #ff7b72; font-weight: bold; }
      .hljs-number, .hljs-literal, .hljs-variable, .hljs-template-variable, .hljs-tag .hljs-attr { color: #79c0ff; }
      .hljs-string, .hljs-doctag { color: #a5d6ff; }
      .hljs-title, .hljs-section, .hljs-selector-id { color: #d2a8ff; font-weight: bold; }
      .hljs-type, .hljs-class .hljs-title { color: #ffa657; font-weight: bold; }
      .hljs-tag, .hljs-name, .hljs-attribute { color: #7ee787; font-weight: normal; }
      .hljs-regexp, .hljs-link { color: #a5d6ff; }
      .hljs-symbol, .hljs-bullet { color: #79c0ff; }
      .hljs-built_in, .hljs-builtin-name { color: #ffa657; }
      .hljs-meta { color: #8b949e; font-weight: bold; }
      .hljs-deletion { background: #490202; }
      .hljs-addition { background: #1a472a; }
      .hljs-emphasis { font-style: italic; }
      .hljs-strong { font-weight: bold; }
    `;
  }

  getLightTheme() {
    return `
      .preview-content {
        color: #333;
        line-height: 1.6;
        word-wrap: break-word;
      }
      .preview-content h1, .preview-content h2, .preview-content h3,
      .preview-content h4, .preview-content h5, .preview-content h6 {
        margin-top: 24px;
        margin-bottom: 16px;
        font-weight: 600;
        line-height: 1.25;
        color: #000;
      }
      .preview-content h1 { font-size: 2em; border-bottom: 1px solid #eaecef; padding-bottom: 0.3em; }
      .preview-content h2 { font-size: 1.5em; border-bottom: 1px solid #eaecef; padding-bottom: 0.3em; }
      .preview-content h3 { font-size: 1.25em; }
      .preview-content p { margin-top: 0; margin-bottom: 16px; }
      .preview-content a { color: #0366d6; text-decoration: none; }
      .preview-content a:hover { text-decoration: underline; }
      .preview-content code {
        padding: 0.2em 0.4em;
        margin: 0;
        font-size: 85%;
        background-color: rgba(27, 31, 35, 0.05);
        border-radius: 3px;
        font-family: ui-monospace, SFMono-Regular, 'SF Mono', Consolas, monospace;
      }
      .preview-content pre {
        padding: 16px;
        overflow: auto;
        font-size: 85%;
        line-height: 1.45;
        background-color: #f6f8fa;
        border-radius: 3px;
        margin-bottom: 16px;
      }
      .preview-content pre code {
        display: inline;
        padding: 0;
        margin: 0;
        overflow: visible;
        line-height: inherit;
        word-wrap: normal;
        background-color: transparent;
        border: 0;
      }
      .preview-content ul, .preview-content ol {
        margin-top: 0;
        margin-bottom: 16px;
        padding-left: 2em;
      }
      .preview-content li + li { margin-top: 0.25em; }
      .preview-content blockquote {
        margin: 0 0 16px;
        padding: 0 1em;
        color: #6a737d;
        border-left: 0.25em solid #dfe2e5;
      }
      .preview-content table {
        border-spacing: 0;
        border-collapse: collapse;
        margin-bottom: 16px;
        width: 100%;
        overflow: auto;
        display: block;
      }
      .preview-content table th, .preview-content table td {
        padding: 6px 13px;
        border: 1px solid #dfe2e5;
      }
      .preview-content table tr:nth-child(2n) {
        background-color: #f6f8fa;
      }
      .preview-content img {
        max-width: 100%;
        box-sizing: content-box;
        background-color: #fff;
      }
      .preview-content hr {
        height: 0.25em;
        padding: 0;
        margin: 24px 0;
        background-color: #e1e4e8;
        border: 0;
      }
    `;
  }
}

module.exports = MarkdownRenderer;
