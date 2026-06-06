const fs = require('fs');
const path = require('path');

// Mock the open module before requiring server
jest.mock('open', () => jest.fn(() => Promise.resolve()));

const MarkdownPreviewServer = require('../src/server');

describe('MarkdownPreviewServer', () => {
  const testFile = path.join(__dirname, 'test.md');

  beforeAll(() => {
    fs.writeFileSync(testFile, '# Test\n\nHello World');
  });

  afterAll(() => {
    if (fs.existsSync(testFile)) {
      fs.unlinkSync(testFile);
    }
  });

  test('should create server instance', () => {
    const server = new MarkdownPreviewServer({
      filePath: testFile,
      port: 9999,
      openBrowser: false,
      watch: false
    });

    expect(server.filePath).toBe(testFile);
    expect(server.port).toBe(9999);
    expect(server.openBrowser).toBe(false);
    expect(server.watch).toBe(false);
  });

  test('should render HTML preview', () => {
    const server = new MarkdownPreviewServer({
      filePath: testFile,
      port: 9999,
      openBrowser: false,
      watch: false
    });

    const html = server.renderHTML();
    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('MDPreview');
    expect(html).toContain('test.md');
  });
});
