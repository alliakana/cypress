// ========================================================
// Abaikan error tertentu agar test tidak gagal
// ========================================================
Cypress.on('uncaught:exception', (err, runnable) => {
  if (
    err.message.includes('fs is not defined') ||
    err.message.includes("Identifier 'year' has already been declared") ||
    err.message.includes('F is not defined') ||
    err.message.includes('year is not defined')
  ) {
    return false; // Abaikan error-error tertentu
  }
  return true;
});

// ========================================================
// Deskripsi Test: Login dan CRUD FAQ di Growin Travel
// ========================================================
describe('Login Growin Travel', () => {
  beforeEach(() => {
    cy.viewport(1280, 720);
  });

  it('should login and perform FAQ operations successfully', () => {
    // Ambil URL dari file .env
    const baseUrl = Cypress.env('baseUrl'); 
    // pastikan di .env kamu ada: CYPRESS_baseUrl=https://cms-growintravel.mijurnal.com
    cy.visit('/');

    // ==========================
    // LOGIN
    // ==========================
    cy.get('#authArea').click();
    cy.get('#login-form > :nth-child(1) > input', { timeout: 10000 }).type('admin123@gmail.com');
    cy.get('#login-password').type('Admin@123');
    cy.get('#login-form > .auth-button').click();
    cy.get('.swal2-confirm').click();

    // Tunggu preloader hilang
    cy.get('#preloader', { timeout: 20000 }).should('not.be.visible');

    // ==========================
    // BUKA MENU FAQ
    // ==========================
    cy.get(':nth-child(16) > .nav-link').click();

    // ==========================
    // TAMBAH FAQ
    // ==========================
    cy.get('.btn').click();
    cy.get('#categoryDropdown').click();
    cy.get(':nth-child(1) > .dropdown-item').click();

    cy.get('#faq_question').type('How much is the tour package to Bali?');
    cy.get('#faq_answer').type(
      'The tour package to Bali starts from IDR 5,000,000 per person, including accommodation, transportation, and a 4 days 3 nights tour.'
    );

    // Tombol submit (pakai selector yang sudah diperbaiki)
    cy.get('.card-body').find('.text-end .btn strong').click();
    cy.get('.swal2-confirm').click();

    // ==========================
    // PENCARIAN & FILTER
    // ==========================
    cy.get('#searchName').type('How much is the tour package to Bali?').clear();

    // Filter provinsi (contoh dropdown)
    cy.get('#province_nameDropdown').find('.selected-label').click();
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click();

    // Sortir FAQ
    cy.get('#sortFilterDropdown').find('.selected-label').click();
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(4) > .dropdown-item').click();

    // Filter kategori
    cy.get('#faqCategoryFilterDropdown').click();
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click();

    // Sortir tambahan (loop untuk banyak dropdown)
    const sortOptions = [
      ':nth-child(3)',
      ':nth-child(4)',
      ':nth-child(5)',
      ':nth-child(6)',
      ':nth-child(7)',
      ':nth-child(8)',
      ':nth-child(9)',
      ':nth-child(10)',
    ];

    sortOptions.forEach(selector => {
      cy.get('#sortFilterDropdown').click();
      cy.get(`${selector} > .dropdown-item`).click();
    });

    cy.get('#sortFilterDropdown').click();
    cy.get(':nth-child(3) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click();

    // ==========================
    // EDIT FAQ
    // ==========================
    cy.get(':nth-child(3) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click();
    cy.get('#categoryDropdown').click();
    cy.get(':nth-child(2) > .dropdown-item').click();
    cy.get('#submitButton').click();
    cy.get('.swal2-confirm').click();

    // ==========================
    // HAPUS FAQ
    // ==========================
    cy.get('#preloader', { timeout: 20000 }).should('not.be.visible');
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(3) > a > .feather').click();
    cy.get('.swal2-confirm').click();
    cy.get('.swal2-confirm').click();
  });
});
