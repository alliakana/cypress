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

    //menu kebijakan
    cy.get('#preloader', { timeout: 20000 }).should('not.be.visible');
    cy.get(':nth-child(20) > .nav-link').click()
    
    //tambah kebijakan
    cy.get('.btn').click()
    cy.get('#policy_title').type("Kebijakan Layanan Pelanggan")
    // Isi CKEditor 5 
    cy.window().then((win) => {
      const ckEditorInstance = win.document
        .querySelector('.ck-restricted-editing_mode_standard')
        ?.ckeditorInstance;

      if (ckEditorInstance) {
        ckEditorInstance.setData('<p>Mengatur jam operasional dukungan, jalur komunikasi (chat/email/telepon), serta lama respon yang dijanjikan.</p>');
      } else {
        throw new Error('CKEditor instance not found');
      }
    });
    cy.get('#submitButton').click()
    cy.get('.swal2-confirm').click()

    //pencarian
    cy.get('.input-group').type("Kebijakan Hemat")
    cy.get('#searchName').clear()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(3) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(4) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(6) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(7) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(8) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown-item').click()

    //edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('#policy_title').clear()
    cy.get('#policy_title').invoke('val', '').type('Kebijakan Pelanggan', { force: true })
    cy.get('#cancelButton').click()

    //hapus
    cy.wait(1000);
    // cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(3) > a > .feather > path').click()
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(3) > a > .feather > path').click({ force: true })
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-confirm').click()
})
})