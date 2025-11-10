Cypress.on('uncaught:exception', (err, runnable) => {
  if (
    err.message.includes('fs is not defined') ||
    err.message.includes("Identifier 'year' has already been declared") ||
    err.message.includes('F is not defined') ||
    err.message.includes('year is not defined')
  ) {
    return false;
  }
  return true;
});

describe('Login Growin Travel', () => {

  beforeEach(() => {
    cy.viewport(1280, 720)
    cy.login(); // ✅ Session login, tidak login ulang
    cy.visit('/admin/dashboard'); // ✅ langsung ke dashboard
  })

  it('should manage informasi', () => {

    cy.get(':nth-child(19) > .collapsed').scrollIntoView().click()
    cy.get('#informations > .nav > :nth-child(1) > .nav-link').click()

    // TOMBOL TAMBAH
    cy.get('.row > .ms-auto > .btn')
      .scrollIntoView()
      .click({ force: true })

    cy.wait(500)
    cy.scrollTo(0, 800)

    // ✅ SEMBUNYIKAN NAVBAR FIXED
    cy.get('.navbar-content').invoke('css', 'display', 'none')

    // TITLE
    cy.get('#title')
      .should('be.visible')
      .click({ force: true })
      .type("my zani", { force: true })

    // TIPE DROPDOWN
    cy.scrollTo(0, 900)
    cy.get('#TipeDropdown').click({ force: true })
    cy.get('.dropdown-item').first().click({ force: true })

    // NAMA TEMPAT + REFERENCES
    cy.get('#references')
      .scrollIntoView()
      .wait(300)
      .click({ force: true })
      .type("aku pemalas yang malas melawan rasa malas", { force: true })

    // CKEDITOR
    cy.window().then((win) => {
      const ckEditorInstance = win.document
        .querySelector('.ck-restricted-editing_mode_standard')
        ?.ckeditorInstance;
      if (ckEditorInstance) ckEditorInstance.setData('<p>aku suka sama zani hehehe ...</p>');
    });

    // UPLOAD FILE
    cy.get('input[type="file"]').eq(1).selectFile('cypress/fixtures/mutan level mbg.jpg', { force: true });

    // SUBMIT
    cy.get('#submitButton').scrollIntoView().click({ force: true })
    cy.get('.swal2-confirm', { timeout: 10000 })
      .should('be.visible')
      .click({ force: true })

  });

});
