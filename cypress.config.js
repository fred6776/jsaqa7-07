const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "e6bvxs",
  allowCypressEnv: false,

  e2e: {
    baseUrl: "http://qamid.tmweb.ru/",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    viewportWidth: 1366,
    viewportHeight: 768,
  },
});
