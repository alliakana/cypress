// cypress/support/commands.js

Cypress.Commands.add('login', () => {
  cy.session('admin-session', () => {
    cy.visit('/', { timeout: 60000 });

    cy.get('#authArea').click()
    cy.get('#login-form > :nth-child(1) > input', { timeout: 10000 }).type('admin123@gmail.com');
    cy.get('#login-password').type('Admin@123')
    cy.get('#login-form > .auth-button').click()
    cy.get('.swal2-confirm').click()

    cy.get('#preloader', { timeout: 30000 }).should('not.be.visible');
  }, {
    cacheAcrossSpecs: true // optional: session tetap dipakai di spec lain
  })
})
// -------------------------------
// HIDE NAVBAR (untuk cegah ketutupan)
// -------------------------------
Cypress.Commands.add('hideNavbar', () => {
  cy.window().then((win) => {
    const navbar = win.document.querySelector('.navbar-content');
    if (navbar) {
      navbar.style.display = 'none';
    }
  });
});


Cypress.Commands.add('scrollAndClick', (selector) => {
  cy.get(selector, { timeout: 20000 })
    .scrollIntoView()
    .should('be.visible')
    .click({ force: true });
});
