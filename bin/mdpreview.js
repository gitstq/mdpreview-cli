#!/usr/bin/env node

const { Command } = require('commander');
const path = require('path');
const fs = require('fs');
const MarkdownPreviewServer = require('../src/server');
const packageJson = require('../package.json');

const program = new Command();

program
  .name('mdpreview')
  .description('📝 A lightweight, real-time Markdown preview CLI tool')
  .version(packageJson.version)
  .argument('<file>', 'Markdown file to preview')
  .option('-p, --port <number>', 'Server port', '3456')
  .option('--no-open', 'Do not open browser automatically')
  .option('-t, --theme <name>', 'Preview theme (github|dark|light)', 'github')
  .option('--no-watch', 'Disable file watching')
  .action(async (file, options) => {
    const filePath = path.resolve(file);
    
    if (!fs.existsSync(filePath)) {
      console.error(`❌ Error: File not found - ${filePath}`);
      process.exit(1);
    }
    
    if (!filePath.endsWith('.md') && !filePath.endsWith('.markdown')) {
      console.warn('⚠️  Warning: File does not have .md or .markdown extension');
    }
    
    const server = new MarkdownPreviewServer({
      filePath,
      port: parseInt(options.port, 10),
      openBrowser: options.open,
      theme: options.theme,
      watch: options.watch
    });
    
    try {
      await server.start();
    } catch (error) {
      console.error('❌ Server error:', error.message);
      process.exit(1);
    }
  });

program.parse();
