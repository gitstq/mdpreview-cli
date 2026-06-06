<div align="center">

# 📝 MDPreview CLI

**A lightweight, real-time Markdown preview CLI tool with live reload, theme support, and syntax highlighting**

[![npm version](https://img.shields.io/npm/v/mdpreview-cli.svg)](https://www.npmjs.com/package/mdpreview-cli)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)](https://nodejs.org/)

[简体中文](#readme-zh-cn) | [繁體中文](#readme-zh-tw) | [English](#readme-en)

</div>

---

<a id="readme-zh-cn"></a>
## 🎉 项目介绍

MDPreview CLI 是一款**轻量级、高性能**的 Markdown 实时预览命令行工具，专为开发者和技术写作者设计。它能够在您编辑 Markdown 文件时，**实时在浏览器中预览渲染效果**，无需手动刷新页面。

### 💡 灵感来源

在编写技术文档、README 文件或博客文章时，频繁地在编辑器和浏览器之间切换查看渲染效果是一件非常繁琐的事情。MDPreview CLI 正是为了解决这个痛点而生，让您可以专注于内容创作，实时看到最终的渲染效果。

### ✨ 自研差异化亮点

- ⚡ **极速启动** - 零配置，一键启动预览服务器
- 🔄 **实时重载** - 文件保存后自动刷新浏览器，无需手动操作
- 🎨 **多主题支持** - 内置 GitHub、Dark、Light 三种精美主题
- 💻 **代码高亮** - 支持 180+ 编程语言的语法高亮
- 📱 **响应式设计** - 完美适配各种屏幕尺寸
- 🔗 **标题锚点** - 自动生成标题锚点，方便文档内导航

---

## ✨ 核心特性

| 特性 | 描述 | 状态 |
|------|------|------|
| 🚀 **实时预览** | 文件修改后自动刷新浏览器 | ✅ 已完成 |
| 🎨 **多主题切换** | 支持 GitHub / Dark / Light 主题 | ✅ 已完成 |
| 💻 **代码高亮** | 180+ 编程语言语法高亮 | ✅ 已完成 |
| 📊 **表格渲染** | 完美支持 Markdown 表格 | ✅ 已完成 |
| 🔗 **自动锚点** | 自动生成标题锚点链接 | ✅ 已完成 |
| 📱 **响应式布局** | 适配桌面端和移动端 | ✅ 已完成 |
| 🌐 **WebSocket 通信** | 低延迟实时更新 | ✅ 已完成 |
| 🖼️ **图片支持** | 支持本地和远程图片 | ✅ 已完成 |

---

## 🚀 快速开始

### 环境要求

- **Node.js** >= 16.0.0
- **npm** >= 8.0.0

### 安装

```bash
# 全局安装
npm install -g mdpreview-cli

# 或使用 npx（无需安装）
npx mdpreview-cli README.md
```

### 基本使用

```bash
# 预览当前目录下的 README.md
mdpreview README.md

# 指定端口和主题
mdpreview README.md -p 8080 -t dark

# 不自动打开浏览器
mdpreview README.md --no-open

# 禁用文件监听
mdpreview README.md --no-watch
```

### 命令行参数

```
Usage: mdpreview [options] <file>

Arguments:
  file                          Markdown file to preview

Options:
  -V, --version                 output the version number
  -p, --port <number>           Server port (default: "3456")
  --no-open                     Do not open browser automatically
  -t, --theme <name>            Preview theme: github|dark|light (default: "github")
  --no-watch                    Disable file watching
  -h, --help                    display help for command
```

---

## 📖 详细使用指南

### 预览演示文档

```bash
# 克隆仓库
git clone https://github.com/gitstq/mdpreview-cli.git
cd mdpreview-cli

# 安装依赖
npm install

# 预览演示文档
npm start examples/demo.md
```

### 在项目中使用

```bash
# 进入你的项目目录
cd your-project

# 预览 README.md
mdpreview README.md

# 使用暗色主题预览文档
mdpreview docs/guide.md -t dark -p 3000
```

### 主题切换

MDPreview CLI 内置三种精美主题：

- **github** - GitHub 风格主题（默认）
- **dark** - 暗色主题，适合夜间使用
- **light** - 简洁的浅色主题

在预览页面顶部的工具栏中，可以直接切换主题。

---

## 💡 设计思路与迭代规划

### 技术选型原因

- **Node.js** - 跨平台、生态丰富、启动快速
- **marked** - 高性能 Markdown 解析器，支持 GFM
- **highlight.js** - 业界标准的代码高亮库
- **WebSocket** - 低延迟双向通信，实现实时更新
- **chokidar** - 跨平台文件监听，稳定可靠

### 后续功能迭代计划

- [ ] 📤 **导出功能** - 支持导出为 HTML / PDF
- [ ] 🔍 **搜索功能** - 文档内容全文搜索
- [ ] 📑 **目录导航** - 自动生成文档目录侧边栏
- [ ] 📝 **编辑模式** - 支持分屏编辑和预览
- [ ] 🌐 **多语言** - 界面多语言支持
- [ ] 🔌 **插件系统** - 支持自定义扩展

### 社区贡献方向

- 提交 Bug 修复和功能建议
- 贡献新的预览主题
- 完善文档和示例
- 分享使用经验和最佳实践

---

## 📦 打包与部署

### 作为 npm 包使用

```bash
# 安装到项目
npm install mdpreview-cli

# 在 package.json 中添加脚本
{
  "scripts": {
    "preview": "mdpreview README.md"
  }
}
```

### 开发模式

```bash
# 克隆仓库
git clone https://github.com/gitstq/mdpreview-cli.git
cd mdpreview-cli

# 安装依赖
npm install

# 运行测试
npm test

# 启动预览
npm start examples/demo.md
```

---

## 🤝 贡献指南

我们欢迎所有形式的贡献！请查看 [CONTRIBUTING.md](CONTRIBUTING.md) 了解详细信息。

### 提交规范

- `feat:` 新增功能
- `fix:` 修复问题
- `docs:` 文档更新
- `style:` 代码格式调整
- `refactor:` 代码重构
- `test:` 测试相关
- `chore:` 构建/工具相关

---

## 📄 开源协议

本项目基于 [MIT 协议](LICENSE) 开源。

---

<a id="readme-zh-tw"></a>
## 🎉 專案介紹

MDPreview CLI 是一款**輕量級、高效能**的 Markdown 即時預覽命令列工具，專為開發者和技術寫作者設計。它能夠在您編輯 Markdown 檔案時，**即時在瀏覽器中預覽渲染效果**，無需手動重新整理頁面。

### 💡 靈感來源

在編寫技術文件、README 檔案或部落格文章時，頻繁地在編輯器和瀏覽器之間切換查看渲染效果是一件非常繁瑣的事情。MDPreview CLI 正是為了解決這個痛點而生，讓您可以專注於內容創作，即時看到最終的渲染效果。

### ✨ 自研差異化亮點

- ⚡ **極速啟動** - 零配置，一鍵啟動預覽伺服器
- 🔄 **即時重載** - 檔案儲存後自動重新整理瀏覽器，無需手動操作
- 🎨 **多主題支援** - 內建 GitHub、Dark、Light 三種精美主題
- 💻 **程式碼高亮** - 支援 180+ 程式語言的語法高亮
- 📱 **響應式設計** - 完美適配各種螢幕尺寸
- 🔗 **標題錨點** - 自動生成標題錨點，方便文件內導航

---

## ✨ 核心特性

| 特性 | 描述 | 狀態 |
|------|------|------|
| 🚀 **即時預覽** | 檔案修改後自動重新整理瀏覽器 | ✅ 已完成 |
| 🎨 **多主題切換** | 支援 GitHub / Dark / Light 主題 | ✅ 已完成 |
| 💻 **程式碼高亮** | 180+ 程式語言語法高亮 | ✅ 已完成 |
| 📊 **表格渲染** | 完美支援 Markdown 表格 | ✅ 已完成 |
| 🔗 **自動錨點** | 自動生成標題錨點連結 | ✅ 已完成 |
| 📱 **響應式佈局** | 適配桌面端和行動端 | ✅ 已完成 |
| 🌐 **WebSocket 通訊** | 低延遲即時更新 | ✅ 已完成 |
| 🖼️ **圖片支援** | 支援本地和遠端圖片 | ✅ 已完成 |

---

## 🚀 快速開始

### 環境要求

- **Node.js** >= 16.0.0
- **npm** >= 8.0.0

### 安裝

```bash
# 全域安裝
npm install -g mdpreview-cli

# 或使用 npx（無需安裝）
npx mdpreview-cli README.md
```

### 基本使用

```bash
# 預覽目前目錄下的 README.md
mdpreview README.md

# 指定連接埠和主題
mdpreview README.md -p 8080 -t dark

# 不自動開啟瀏覽器
mdpreview README.md --no-open

# 停用檔案監聽
mdpreview README.md --no-watch
```

### 命令列參數

```
Usage: mdpreview [options] <file>

Arguments:
  file                          Markdown file to preview

Options:
  -V, --version                 output the version number
  -p, --port <number>           Server port (default: "3456")
  --no-open                     Do not open browser automatically
  -t, --theme <name>            Preview theme: github|dark|light (default: "github")
  --no-watch                    Disable file watching
  -h, --help                    display help for command
```

---

## 📖 詳細使用指南

### 預覽演示文件

```bash
# 克隆倉庫
git clone https://github.com/gitstq/mdpreview-cli.git
cd mdpreview-cli

# 安裝依賴
npm install

# 預覽演示文件
npm start examples/demo.md
```

### 在專案中使用

```bash
# 進入你的專案目錄
cd your-project

# 預覽 README.md
mdpreview README.md

# 使用暗色主題預覽文件
mdpreview docs/guide.md -t dark -p 3000
```

### 主題切換

MDPreview CLI 內建三種精美主題：

- **github** - GitHub 風格主題（預設）
- **dark** - 暗色主題，適合夜間使用
- **light** - 簡潔的淺色主題

在預覽頁面頂部的工具列中，可以直接切換主題。

---

## 💡 設計思路與迭代規劃

### 技術選型原因

- **Node.js** - 跨平台、生態豐富、啟動快速
- **marked** - 高效能 Markdown 解析器，支援 GFM
- **highlight.js** - 業界標準的程式碼高亮庫
- **WebSocket** - 低延遲雙向通訊，實現即時更新
- **chokidar** - 跨平台檔案監聽，穩定可靠

### 後續功能迭代計劃

- [ ] 📤 **匯出功能** - 支援匯出為 HTML / PDF
- [ ] 🔍 **搜尋功能** - 文件內容全文搜尋
- [ ] 📑 **目錄導航** - 自動生成文件目錄側邊欄
- [ ] 📝 **編輯模式** - 支援分屏編輯和預覽
- [ ] 🌐 **多語言** - 介面多語言支援
- [ ] 🔌 **外掛系統** - 支援自定義擴展

### 社群貢獻方向

- 提交 Bug 修復和功能建議
- 貢獻新的預覽主題
- 完善文件和範例
- 分享使用經驗和最佳實踐

---

## 📦 打包與部署

### 作為 npm 套件使用

```bash
# 安裝到專案
npm install mdpreview-cli

# 在 package.json 中添加腳本
{
  "scripts": {
    "preview": "mdpreview README.md"
  }
}
```

### 開發模式

```bash
# 克隆倉庫
git clone https://github.com/gitstq/mdpreview-cli.git
cd mdpreview-cli

# 安裝依賴
npm install

# 執行測試
npm test

# 啟動預覽
npm start examples/demo.md
```

---

## 🤝 貢獻指南

我們歡迎所有形式的貢獻！請查看 [CONTRIBUTING.md](CONTRIBUTING.md) 了解詳細資訊。

### 提交規範

- `feat:` 新增功能
- `fix:` 修復問題
- `docs:` 文件更新
- `style:` 程式碼格式調整
- `refactor:` 程式碼重構
- `test:` 測試相關
- `chore:` 構建/工具相關

---

## 📄 開源協議

本專案基於 [MIT 協議](LICENSE) 開源。

---

<a id="readme-en"></a>
## 🎉 Project Introduction

MDPreview CLI is a **lightweight, high-performance** real-time Markdown preview command-line tool designed for developers and technical writers. It allows you to **preview rendered Markdown in your browser in real-time** while editing, without manually refreshing the page.

### 💡 Inspiration

When writing technical documentation, README files, or blog posts, constantly switching between your editor and browser to check rendering effects is tedious. MDPreview CLI was born to solve this pain point, letting you focus on content creation while seeing the final rendered output in real-time.

### ✨ Differentiation Highlights

- ⚡ **Blazing Fast** - Zero configuration, one-click preview server startup
- 🔄 **Live Reload** - Browser auto-refreshes when files are saved
- 🎨 **Multiple Themes** - Built-in GitHub, Dark, and Light themes
- 💻 **Syntax Highlighting** - Supports 180+ programming languages
- 📱 **Responsive Design** - Perfectly adapts to all screen sizes
- 🔗 **Heading Anchors** - Auto-generated heading anchors for easy navigation

---

## ✨ Core Features

| Feature | Description | Status |
|---------|-------------|--------|
| 🚀 **Live Preview** | Auto-refresh browser on file changes | ✅ Completed |
| 🎨 **Theme Switching** | GitHub / Dark / Light themes | ✅ Completed |
| 💻 **Code Highlighting** | 180+ programming languages | ✅ Completed |
| 📊 **Table Rendering** | Full Markdown table support | ✅ Completed |
| 🔗 **Auto Anchors** | Auto-generated heading anchor links | ✅ Completed |
| 📱 **Responsive Layout** | Desktop and mobile friendly | ✅ Completed |
| 🌐 **WebSocket Communication** | Low-latency real-time updates | ✅ Completed |
| 🖼️ **Image Support** | Local and remote image support | ✅ Completed |

---

## 🚀 Quick Start

### Requirements

- **Node.js** >= 16.0.0
- **npm** >= 8.0.0

### Installation

```bash
# Global installation
npm install -g mdpreview-cli

# Or use npx (no installation needed)
npx mdpreview-cli README.md
```

### Basic Usage

```bash
# Preview README.md in current directory
mdpreview README.md

# Specify port and theme
mdpreview README.md -p 8080 -t dark

# Don't open browser automatically
mdpreview README.md --no-open

# Disable file watching
mdpreview README.md --no-watch
```

### CLI Options

```
Usage: mdpreview [options] <file>

Arguments:
  file                          Markdown file to preview

Options:
  -V, --version                 output the version number
  -p, --port <number>           Server port (default: "3456")
  --no-open                     Do not open browser automatically
  -t, --theme <name>            Preview theme: github|dark|light (default: "github")
  --no-watch                    Disable file watching
  -h, --help                    display help for command
```

---

## 📖 Detailed Usage Guide

### Preview Demo Document

```bash
# Clone repository
git clone https://github.com/gitstq/mdpreview-cli.git
cd mdpreview-cli

# Install dependencies
npm install

# Preview demo document
npm start examples/demo.md
```

### Use in Your Project

```bash
# Navigate to your project
cd your-project

# Preview README.md
mdpreview README.md

# Preview with dark theme
mdpreview docs/guide.md -t dark -p 3000
```

### Theme Switching

MDPreview CLI includes three beautiful themes:

- **github** - GitHub-style theme (default)
- **dark** - Dark theme, perfect for nighttime use
- **light** - Clean light theme

You can switch themes directly from the toolbar at the top of the preview page.

---

## 💡 Design Philosophy & Roadmap

### Technology Choices

- **Node.js** - Cross-platform, rich ecosystem, fast startup
- **marked** - High-performance Markdown parser with GFM support
- **highlight.js** - Industry-standard code highlighting library
- **WebSocket** - Low-latency bidirectional communication for real-time updates
- **chokidar** - Cross-platform file watching, stable and reliable

### Future Roadmap

- [ ] 📤 **Export Feature** - Export to HTML / PDF
- [ ] 🔍 **Search Function** - Full-text document search
- [ ] 📑 **TOC Navigation** - Auto-generated document table of contents sidebar
- [ ] 📝 **Edit Mode** - Split-screen editing and preview
- [ ] 🌐 **Multi-language** - UI multi-language support
- [ ] 🔌 **Plugin System** - Custom extension support

### Community Contributions

- Submit bug fixes and feature suggestions
- Contribute new preview themes
- Improve documentation and examples
- Share usage experiences and best practices

---

## 📦 Packaging & Deployment

### As npm Package

```bash
# Install to project
npm install mdpreview-cli

# Add script to package.json
{
  "scripts": {
    "preview": "mdpreview README.md"
  }
}
```

### Development Mode

```bash
# Clone repository
git clone https://github.com/gitstq/mdpreview-cli.git
cd mdpreview-cli

# Install dependencies
npm install

# Run tests
npm test

# Start preview
npm start examples/demo.md
```

---

## 🤝 Contributing

We welcome all forms of contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

### Commit Convention

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation update
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test changes
- `chore:` Build/tooling changes

---

## 📄 License

This project is open-sourced under the [MIT License](LICENSE).

---

<div align="center">

**Made with ❤️ by [gitstq](https://github.com/gitstq)**

If you find this project helpful, please give it a ⭐️!

</div>
