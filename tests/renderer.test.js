const MarkdownRenderer = require('../src/renderer');

describe('MarkdownRenderer', () => {
  let renderer;

  beforeEach(() => {
    renderer = new MarkdownRenderer();
  });

  test('should render basic markdown', () => {
    const markdown = '# Hello World\n\nThis is a paragraph.';
    const html = renderer.render(markdown);
    expect(html).toContain('<h1');
    expect(html).toContain('Hello World');
    expect(html).toContain('<p>This is a paragraph.</p>');
  });

  test('should render code blocks with syntax highlighting', () => {
    const markdown = '```javascript\nconst x = 1;\n```';
    const html = renderer.render(markdown);
    expect(html).toContain('<pre>');
    expect(html).toContain('<code');
  });

  test('should render tables', () => {
    const markdown = '| A | B |\n|---|---|\n| 1 | 2 |';
    const html = renderer.render(markdown);
    expect(html).toContain('<table>');
    expect(html).toContain('<td>1</td>');
  });

  test('should render lists', () => {
    const markdown = '- Item 1\n- Item 2';
    const html = renderer.render(markdown);
    expect(html).toContain('<ul>');
    expect(html).toContain('<li>Item 1</li>');
  });

  test('should return available themes', () => {
    const themes = renderer.getAvailableThemes();
    expect(themes).toContain('github');
    expect(themes).toContain('dark');
    expect(themes).toContain('light');
  });

  test('should return CSS for themes', () => {
    const githubCSS = renderer.getThemeCSS('github');
    const darkCSS = renderer.getThemeCSS('dark');
    const lightCSS = renderer.getThemeCSS('light');

    expect(githubCSS).toContain('.preview-content');
    expect(darkCSS).toContain('.preview-content');
    expect(lightCSS).toContain('.preview-content');
  });

  test('should handle empty markdown', () => {
    const html = renderer.render('');
    expect(html).toBe('');
  });

  test('should render blockquotes', () => {
    const markdown = '> This is a quote';
    const html = renderer.render(markdown);
    expect(html).toContain('<blockquote>');
    expect(html).toContain('This is a quote');
  });
});
