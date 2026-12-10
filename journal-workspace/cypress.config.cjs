// Run from the repository root so both the fixture paths and artifacts are stable.
module.exports = {
  e2e: {
    baseUrl: 'http://127.0.0.1:4000',
    specPattern: 'cypress/e2e/comprehensive-e2e-suite.cy.cjs',
    supportFile: false,
    defaultCommandTimeout: 15000,
  },
  screenshotsFolder: 'artifacts/cypress/screenshots',
  videosFolder: 'artifacts/cypress/videos',
  video: true,
  reporter: 'junit',
  reporterOptions: {
    mochaFile: 'artifacts/junit/test-results-[hash].xml',
    toConsole: true,
  },
};
