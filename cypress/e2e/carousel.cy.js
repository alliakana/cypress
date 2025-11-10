Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Login Growin Travel', () => {

    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes('fs is not defined') ||
            err.message.includes('Identifier \'year\' has already been declared')
          ) {
            return false
          }
          
        })
beforeEach(() => {
  cy.viewport(1280, 720)
})

it('should login with valid credentials', () => {
    cy.visit('https://cms-growintravel.mijurnal.com');
    //login
    cy.get('#authArea').click()
    cy.get('#login-form > :nth-child(1) > input', { timeout: 10000 }).type('admin123@gmail.com');
    cy.get('#login-password').type('Admin@123')
    cy.get('#login-form > .auth-button').click()
    cy.get('.swal2-confirm').click()

    //menu carousel
    cy.get('#preloader', { timeout: 20000 }).should('not.be.visible');
    cy.get(':nth-child(17) > .nav-link').click()

    //tambah carousel
    cy.get('.btn',{ force: true }).click()
    cy.get('#carousel_title').type("Where Legends Live On")
    cy.get('#carousel_subtitle').type("Mount Kawi")
     // Isi CKEditor 5 
    cy.window().then((win) => {
      const ckEditorInstance = win.document
        .querySelector('.ck-restricted-editing_mode_standard')
        ?.ckeditorInstance;

      if (ckEditorInstance) {
        ckEditorInstance.setData('<p>Famous for its mystical stories and heritage sites, Mount Kawi offers a unique blend of history, culture, and spiritual journeys.</p>');
      } else {
        throw new Error('CKEditor instance not found');
      }
    });
    cy.get('input[type="file"]', { timeout: 10000 }).eq(1)
    .selectFile('cypress/fixtures/kawi.jpeg', { force: true });
    cy.get('#submitButton').click()
    cy.get('.swal2-confirm').click()

    //pencarian nama
    cy.get('#searchName').type("Where Legends")
    cy.get('#searchName').clear()

    //pencarian urutan
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(3) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(4) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown-item').click()

    //edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('#carousel_subtitle').clear()
    cy.get('#carousel_subtitle').invoke('val', '').type('Mount Kawi, Malang', { force: true })
    cy.get('#submitButton').click()
    cy.get('.swal2-confirm').click()

    //hapus
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(3) > a > .feather').click()
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-confirm').click()
         
})
})