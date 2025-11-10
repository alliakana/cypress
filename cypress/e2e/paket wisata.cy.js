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

    //menu paket wisata
    cy.get('#preloader', { timeout: 20000 }).should('not.be.visible');
    cy.get(':nth-child(6) > .nav-link').click()

    //tambah paket wisata
    cy.get('.row > .ms-auto > .btn').click()
    cy.get('#package_name').type('Alun Alun Bojonegro')
    cy.get('#typeDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(1) > .dropdown-item').click()
    cy.get('#daterange').click()
    cy.get('[aria-label="August 27, 2025"]').click()
    cy.get('[aria-label="September 5, 2025"]').click()
    cy.get('#trip_duration').type("10 Hari 9 Malam")
    cy.get('#categoryDropdown').click()
    cy.get(':nth-child(9) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()
    cy.get(':nth-child(12) > .custom-multi-select > .multi-select-wrapper').click()
    cy.get('[data-value="0a1bf1ed-8a4b-4ce1-bd72-bbfa41cf8c8d"]').click()
    cy.get('.container.mb-3 > .custom-multi-select > .multi-select-wrapper').click()
    cy.get('[data-value="19e3a2b0-ad7a-4d4b-af74-48e516624e1b"]').click()
    cy.get('[name="prices[0][min_pax]"]').type("1")
    cy.get('[name="prices[0][max_pax]"]').type("5")
    cy.get('[name="prices[0][price_child_low_season]"]').type("100.000")
    cy.get('[name="prices[0][price_adult_low_season]"]').type("175.000")
    cy.get('[name="prices[0][price_child_high_season]"]').type("200.000")
    cy.get('[name="prices[0][price_adult_high_season]"]').type("275.000")
    cy.get('#hargaPackageButtonWrapper > .btn').click()
    cy.get('[name="prices[1][min_pax]"]').type("10")
    cy.get('[name="prices[1][max_pax]"]').type("50")
    cy.get('[name="prices[1][price_child_low_season]"]').type("250.000")
    cy.get('[name="prices[1][price_adult_low_season]"]').type("350.000")
    cy.get('[name="prices[1][price_child_high_season]"]').type("350.000")
    cy.get('[name="prices[1][price_adult_high_season]"]').type("500.000")
    cy.get('#additionalDropdown').click()
    cy.get('.additional-item-row > .col-lg-8 > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()
    cy.get('.additional-item-row > .col-lg-4 > .form-control').type("250.000")
    cy.get('#additionalButtonWrapper > .btn').click()
    cy.get('#additionalDropdown-1').click()
    cy.get(':nth-child(3) > .col-lg-8 > .dropdown > .dropdown-menu > :nth-child(1) > .dropdown-item').click()
    cy.get(':nth-child(3) > .col-lg-4 > .form-control').type("200.000")
    cy.get('.col-lg-8 > .form-control').type("Alun Alun")
    cy.get('.drop-pickup > :nth-child(1) > .form-control').type("Bojonegoro")
    cy.get('.drop-pickup > :nth-child(2) > .form-control').type("Jawa Timur")
    cy.get('#destinationDropdown').click()
    cy.get('.detail-itinerary > .col-lg-8 > .dropdown > .dropdown-menu > :nth-child(1) > .dropdown-item').click()
    cy.window().then((win) => {
    const editors = win.document.querySelectorAll('.ck-restricted-editing_mode_standard');
    const firstEditor = editors[0]?.ckeditorInstance;
    const secondEditor = editors[1]?.ckeditorInstance;

    if (firstEditor) {
      firstEditor.setData('<p>Alun-alun Bojonegoro adalah sebuah tanah lapang yang berada di pusat Kabupaten Bojonegoro, Jawa Timur. alun-alun ini juga digunakan untuk berbagai kegiatan masyarakat, yaitu; salat Ied, pertandingan voly, konser musik, pertunjukan wayang kulit, dan sebagainya. Di bagian barat alun-alun berdiri Masjid Agung Bojonegoro.</p>');
    }

    if (secondEditor) {
      secondEditor.setData('<p>Ruang publik hijau yang menjadi pusat aktivitas warga dan kegiatan ekonomi di Bojonegoro, Jawa Timur. Tempat ini menawarkan suasana asri dan sejuk dengan banyak pohon rindang, menjadikannya favorit untuk bersantai dan berkumpul. Selain itu, alun-alun ini menjadi pusat kegiatan komunitas, tempat berlangsungnya berbagai acara seni, olahraga, dan pasar, serta pusat aktivitas ekonomi lokal seperti pedagang kaki lima dan UKM. Alun-alun juga merupakan titik sentral Bojonegoro dengan bangunan penting seperti Masjid Agung, Pendopo, dan kantor pemerintahan di sekitarnya.</p>');
    }
    });
    cy.get('input[type="file"]', { timeout: 10000 }).eq(2)
    .selectFile('cypress/fixtures/alun bjn.jpeg', { force: true });
    cy.get('input[type="file"]', { timeout: 10000 }).eq(2)
    .selectFile('cypress/fixtures/alun bjn2.jpeg', { force: true });
    cy.get('#submitButton').click()
    cy.get('.swal2-confirm').click()

    //pencarian nama
    cy.get('#searchName').type("Alun Alun Bojonegoro")
    cy.get('#searchName').clear()

    //pencarian pilih tipe
    cy.get('#typeFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(4) > .dropdown-item').click()
    cy.get('#typeFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click()
    cy.get('#typeFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()

    //pencarian destinasi
    cy.get('#destinationFilterDropdown').click()
    cy.get(':nth-child(3) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click()
    cy.get('#destinationFilterDropdown').click()
    cy.get(':nth-child(3) > .dropdown > .dropdown-menu > :nth-child(4) > .dropdown-item').click()
    cy.get('#destinationFilterDropdown').click()
    cy.get(':nth-child(3) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()

    //pencarian harga
    cy.get('#priceFilterDropdown').click()
    cy.get(':nth-child(4) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click()
    cy.get('#priceFilterDropdown').click()
    cy.get(':nth-child(4) > .dropdown > .dropdown-menu > :nth-child(4) > .dropdown-item').click()
    cy.get('#priceFilterDropdown').click()
    cy.get(':nth-child(4) > .dropdown > .dropdown-menu > :nth-child(5) > .dropdown-item').click()
    cy.get('#priceFilterDropdown').click()
    cy.get(':nth-child(4) > .dropdown > .dropdown-menu > :nth-child(6) > .dropdown-item').click()
    cy.get('#priceFilterDropdown').click()
    cy.get(':nth-child(4) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()

    //pencarian urutan
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown > .dropdown-menu > :nth-child(4) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown > .dropdown-menu > :nth-child(5) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown > .dropdown-menu > :nth-child(6) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown > .dropdown-menu > :nth-child(7) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown > .dropdown-menu > :nth-child(8) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown > .dropdown-menu > :nth-child(9) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown > .dropdown-menu > :nth-child(10) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown > .dropdown-menu > :nth-child(11) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown > .dropdown-menu > :nth-child(12) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()

    // //edit
    // cy.get(':nth-child(2) > :nth-child(9) > .list-unstyled > :nth-child(2) > a > .feather').click()
    // // cy.get(':nth-child(1) > :nth-child(9) > .list-unstyled > :nth-child(2) > a > .feather')

    //pilih untuk di uploud
    cy.get(':nth-child(1) > :nth-child(1) > .row-checkbox').click()
    cy.get('#upload-btn').click()
    cy.get('.swal2-confirm').click()


    //hapus
    cy.get(':nth-child(1) > :nth-child(9) > .list-unstyled > :nth-child(3) > a > .feather').click()
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-confirm').click()



})
})