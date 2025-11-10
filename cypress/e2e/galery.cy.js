// cypress/e2e/gallery.cy.js

Cypress.on('uncaught:exception', (err, runnable) => {
  if (
    err.message.includes('fs is not defined') ||
    err.message.includes("Identifier 'year' has already been declared") ||
    err.message.includes('F is not defined') ||
    err.message.includes('year is not defined')
  ) return false;
  return true;
});

describe('CRUD Gallery Growin Travel', () => {

  beforeEach(() => {
    cy.viewport(1280, 720);
    cy.login();        // pakai session login
    cy.visit('/admin/dashboard');
    cy.hideNavbar();   // cegah ketutupan element
  });

  it('Tambah, cari, edit, hapus gallery', () => {

    // ================== MENU GALERI ==================
    cy.get('#preloader', { timeout: 20000 }).should('not.be.visible');
    cy.get(':nth-child(18) > .nav-link', { timeout: 20000 })
      .scrollIntoView()
      .click({ force: true });

    // ================== TAMBAH GALLERY ==================
    cy.scrollAndClick('.ms-auto > .btn'); // tombol tambah gallery

    // Pilih destination
    cy.scrollAndClick('#destinationDropdown');
    cy.get(':nth-child(743) > .dropdown-item').click({ force: true });

    // Upload file (foto/video lokal)
    cy.get('input[type="file"]', { timeout: 10000 })
      .eq(0)
      .scrollIntoView()
      .should('exist')
      .selectFile('cypress/fixtures/mutan level mbg.jpg', { force: true });

    // Submit
    cy.scrollAndClick('#submitButton > span > strong');
    cy.get('.swal2-confirm').click({ force: true });

    // ================== PENCARIAN ==================
cy.get('#searchName', { timeout: 20000 })
  .as('searchInput');

cy.get('@searchInput')
  .scrollIntoView()
  .should('be.visible')
  .type('Destination qui unde 419', { force: true })
  .clear({ force: true });

    // ================== EDIT ==================
    cy.scrollAndClick(':nth-child(1) > .card > .card-img-top > .dropdown');
    cy.get(':nth-child(1) > .card > .card-img-top > .dropdown > .dropdown-menu > :nth-child(1) > .dropdown-item')
      .click({ force: true });

    cy.get('input[type="file"]', { timeout: 10000 })
      .eq(0)
      .selectFile('cypress/fixtures/mutan level mbg.jpg', { force: true });

    cy.scrollAndClick('#submitButton');
    cy.get('.swal2-confirm').click({ force: true });

    // ================== HAPUS ==================
    cy.scrollAndClick(':nth-child(1) > .card > .card-img-top > .dropdown');
    cy.get(':nth-child(1) > .card > .card-img-top > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item')
      .click({ force: true });

    cy.get('.swal2-confirm').click({ force: true });
    cy.get('.swal2-confirm').click({ force: true });

  });
});
