const { defineConfig } = require("cypress");   // <--- ini penting
require('dotenv').config();

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL, // untuk cy.visit('/')
    env: {
      username: process.env.USERNAME,
      password: process.env.PASSWORD
    },
    setupNodeEvents(on, config) {
      // optional: bisa taruh plugin di sini
    },
  },
});