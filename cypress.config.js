const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    // The specs stay where they were, in cypress/integration.
    specPattern: 'cypress/integration/**/*.spec.js',
    supportFile: 'cypress/support/index.js',
    // Several specs rely on the page loaded by an earlier test, as they did in Cypress 4.
    testIsolation: false,
  },
});
