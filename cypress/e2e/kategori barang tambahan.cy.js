// Abaikan error tertentu agar tes tidak gagal
Cypress.on('uncaught:exception', (err, runnable) => {
  if (
    err.message.includes('fs is not defined') ||
    err.message.includes("Identifier 'year' has already been declared")
  ) {
    return false;
  }
});

describe('Login Growin Travel - CRUD Kategori Barang Tambahan', () => {

  beforeEach(() => {
    cy.viewport(1280, 720);
    cy.login(); // 🔥 Gunakan session login dari commands.js
  });

  it('Melakukan login dan CRUD kategori barang tambahan', () => {
    // Pastikan halaman sudah terbuka setelah login
    cy.visit('https://cms-growintravel.mijurnal.com');

    // Navigasi ke menu kategori barang tambahan
    cy.wait(2000);
    cy.get(':nth-child(3) > .collapsed').click();
    cy.get('#additional-services > .nav > :nth-child(2) > .nav-link').click();

    // ➕ Tambah kategori barang tambahan
    cy.get('.btn').click();
    cy.get('#additional_service_category_name').type('HP');
    cy.get('#submitButton').click();
    cy.get('.swal2-confirm').click();

    // 🔍 Pencarian dan sorting
    cy.get('#searchName').type('HP', { delay: 300 });
    cy.get('#searchName').clear();

    const sortOptions = [3, 4, 5, 6, 2];
    sortOptions.forEach((i) => {
      cy.get('#sortFilterDropdown').click();
      cy.get(`:nth-child(${i}) > .dropdown-item`).click({ delay: 300 });
    });

    // ✏️ Edit kategori
    cy.get(':nth-child(1) > .text-center > .list-unstyled > .me-2 > a > .feather')
      .click({ delay: 500 });
    cy.get('#additional_service_category_name')
      .clear()
      .type('Phone');
    cy.get('#submitButton').click();
    cy.get('.swal2-confirm').click();

    // ❌ Hapus kategori
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click();
    cy.get('.swal2-confirm').click();
    cy.get('.swal2-confirm').click();
  });
});
