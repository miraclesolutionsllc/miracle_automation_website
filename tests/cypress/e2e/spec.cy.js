describe('Website Tests', () => {
  beforeEach(() => {
    cy.visit('/'); // Replace with your site's URL
  });

  it('Home page is loaded correctly', () => {
      cy.contains('Miracle Automation'); 
      cy.get('header').should('be.visible'); // Test if header is visible
      cy.verifyImagesLoaded();
      cy.verifyVideosLoaded();
  });

  it('services page is loaded correctly', () => {
      cy.get('a[href="services.html"]').first().click(); // Simulate clicking the "Services" link
      cy.url().should('include', '/services.html'); // Check if URL changed
      cy.get('h2').contains('Our Automation Solutions'); // Validate the Services page content
      cy.verifyImagesLoaded();
  });

  it('contact form is loaded correctly', () => {
      cy.visit('/contact.php'); // Navigate to contact page
      cy.get('#name').type('John Doe'); // Fill the name field
      cy.get('#email').type('john.doe@example.com'); // Fill the email field
      cy.get('#phone').type('1234567890'); // Fill the phone number
      cy.get('#company').type('Amazing Company Inc'); // fill in the company name
      cy.get('#message').type('Hello, this is a test message!'); // Fill the message
      // We cannot test the submit form on localhost - skip the validation
      cy.verifyImagesLoaded();
  });

  it('about us page is loaded correctly', () => {
    cy.get('a[href="about.html"]').click();  // simulate clicking on the "About Us" link
    cy.url().should('include', '/about.html');  // check if url has changed
    cy.get('h1').contains('About Miracle Automation');
    cy.verifyImagesLoaded();
  });
})