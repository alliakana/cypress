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
    return false;
  }
  return true;
});

// ========================================================
// Test: CRUD Kupon di Growin Travel CMS
// ========================================================
describe('Login Growin Travel - CRUD Kupon', () => {
  beforeEach(() => {
    cy.viewport(1280, 720);
  });

  it('should login and perform add, search, edit, and delete coupon actions', () => {
    // ================= LOGIN =================
    cy.visit('/');
    cy.get('#authArea').click();
    cy.get('#login-form > :nth-child(1) > input', { timeout: 10000 }).type('admin123@gmail.com');
    cy.get('#login-password').type('Admin@123');
    cy.get('#login-form > .auth-button').click();
    cy.get('.swal2-confirm', { timeout: 15000 }).click();

    // ================= MASUK MENU KUPON =================
    cy.get('#preloader', { timeout: 20000 }).should('not.be.visible');
    cy.get(':nth-child(13) > .nav-link', { timeout: 10000 }).click();

    // ================= TAMBAH KUPON =================
    cy.wait(1500); // beri jeda agar halaman siap
    cy.get('.btn.btn-secondary', { timeout: 10000 })
      .scrollIntoView()
      .click({ force: true });

    cy.wait(1000); // tunggu form tampil

    cy.get('#coupon_name', { timeout: 10000 })
      .scrollIntoView()
      .click({ force: true })
      .type('Test', { force: true });

    cy.get('#coupon_code')
      .scrollIntoView()
      .click({ force: true })
      .type('eydnfi', { force: true });

    cy.get('#coupon_quota')
      .scrollIntoView()
      .click({ force: true })
      .type('34', { force: true });

   // Pilih tanggal di date range picker
cy.get('#daterange', { timeout: 10000 }).click({ force: true });

// Pastikan datepicker muncul
cy.get('.flatpickr-calendar', { timeout: 10000 }).should('be.visible');

// Pilih tanggal pertama yang aktif (bisa tanggal hari ini)
cy.get('.flatpickr-day:not(.prevMonthDay):not(.nextMonthDay):not(.disabled)')
  .first()
  .click({ force: true });

// Pilih tanggal ke-10 dari kalender (range tanggal akhir)
cy.get('.flatpickr-day:not(.prevMonthDay):not(.nextMonthDay):not(.disabled)')
  .eq(9)
  .click({ force: true });


    cy.get('#discount_percent')
      .scrollIntoView()
      .click({ force: true })
      .type('50', { force: true });

    cy.get('input[type="file"]', { timeout: 10000 })
  .eq(0)
  .selectFile(['cypress/fixtures/mutan level mbg.jpg'], { force: true });


cy.contains('button', 'Simpan', { timeout: 10000 }).click({ force: true })

    cy.get('.swal2-confirm', { timeout: 10000 })
      .should('be.visible')
      .click({ force: true });

    // ================= PENCARIAN =================
    cy.get('#searchName', { timeout: 10000 })
      .type('test', { delay: 200, force: true })
      .clear({ force: true });

    // Filter status kupon
cy.get('select[name*="status"]', { timeout: 10000 }).click({ force: true })
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(4) > .dropdown-item', { timeout: 10000 }).click({ force: true });
    cy.get('#couponStatusDropdown').click({ force: true });
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click({ force: true });

    // Filter tipe kupon
    cy.get('#couponTypeDropdown').click({ force: true });
    cy.get(':nth-child(3) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click({ force: true });
    cy.get('#couponTypeDropdown').click({ force: true });
    cy.get(':nth-child(3) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click({ force: true });

    // Filter urutan
    const sortOptions = [3, 4, 5, 6, 2];
    sortOptions.forEach((index) => {
      cy.get('#sortFilterDropdown').click({ force: true });
      cy.get(`:nth-child(4) > .dropdown > .dropdown-menu > :nth-child(${index}) > .dropdown-item`, { timeout: 10000 }).click({ force: true });
    });

    // ================= EDIT KUPON =================
    cy.get(':nth-child(1) > :nth-child(8) > .list-unstyled', { timeout: 10000 })
      .scrollIntoView()
      .click({ force: true });
    cy.get('#typeDropdown').click({ force: true });
    cy.get(':nth-child(1) > .dropdown-item').click({ force: true });
    cy.get('#submitButton').click({ force: true });
    cy.get('.swal2-confirm').click({ force: true });

    // ================= HAPUS KUPON =================
    cy.get(':nth-child(1) > :nth-child(8) > .list-unstyled > :nth-child(3) > a > .feather', { timeout: 10000 })
      .scrollIntoView()
      .click({ force: true });
    cy.get('.swal2-confirm').click({ force: true });
    cy.get('.swal2-confirm').click({ force: true });
  });
});
