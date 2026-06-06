# MDPreview CLI 演示文档

🎉 欢迎使用 **MDPreview CLI** - 轻量级 Markdown 实时预览工具！

## ✨ 核心特性

- 🚀 **实时预览** - 文件修改后自动刷新浏览器
- 🎨 **多主题支持** - GitHub / Dark / Light 三种主题
- 💻 **代码高亮** - 支持 180+ 编程语言的语法高亮
- 📱 **响应式设计** - 完美适配各种屏幕尺寸
- ⚡ **轻量快速** - 零配置，一键启动

## 🚀 快速开始

### 安装

```bash
npm install -g mdpreview-cli
```

### 使用

```bash
# 预览当前目录下的 README.md
mdpreview README.md

# 指定端口和主题
mdpreview README.md -p 8080 -t dark

# 不自动打开浏览器
mdpreview README.md --no-open
```

## 💡 代码示例

### JavaScript

```javascript
const mdpreview = require('mdpreview-cli');

// 启动预览服务器
const server = new mdpreview.MarkdownPreviewServer({
  filePath: './README.md',
  port: 3456,
  theme: 'github'
});

server.start();
```

### Python

```python
import requests

# 获取渲染后的 HTML
response = requests.get('http://localhost:3456/api/content')
data = response.json()
print(data['html'])
```

### SQL

```sql
SELECT 
  id,
  title,
  created_at
FROM documents
WHERE status = 'published'
ORDER BY created_at DESC;
```

## 📊 表格示例

| 特性 | 描述 | 状态 |
|------|------|------|
| 实时预览 | 文件修改自动刷新 | ✅ 已完成 |
| 主题切换 | 支持多种预览主题 | ✅ 已完成 |
| 代码高亮 | 180+ 语言支持 | ✅ 已完成 |
| 导出功能 | 导出为 HTML/PDF | 🚧 开发中 |

## 📖 引用块

> "好的文档是项目成功的一半。"
> 
> —— 某位智者

## 🔗 链接与图片

- [GitHub 仓库](https://github.com/gitstq/mdpreview-cli)
- [问题反馈](https://github.com/gitstq/mdpreview-cli/issues)

---

**感谢使用 MDPreview CLI！** 🙏
