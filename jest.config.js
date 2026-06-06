module.exports = {
  testEnvironment: 'node',
  transformIgnorePatterns: [
    'node_modules/(?!(open|default-browser|define-lazy-prop|is-inside-container|is-wsl)/)'
  ],
  moduleNameMapper: {
    '^open$': '<rootDir>/tests/__mocks__/open.js'
  }
};
