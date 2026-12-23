describe('Task 1: functional UI tests', () => {
  it('logs in with valid demo credentials', () => {
    cy.visit('/login');
    cy.get('#username').type('tomsmith');
    cy.get('#password').type('SuperSecretPassword!');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/secure');
    cy.get('#flash').should('contain', 'You logged into a secure area!');
  });
  it('rejects an incorrect password', () => {
    cy.visit('/login');
    cy.get('#username').type('tomsmith');
    cy.get('#password').type('wrong');
    cy.get('button[type="submit"]').click();
    cy.get('#flash').should('contain', 'Your password is invalid!');
  });
  it('opens Checkboxes from the index', () => {
    cy.visit('/');
    cy.contains('a', 'Checkboxes').click();
    cy.url().should('include', '/checkboxes');
    cy.get('h3').should('have.text', 'Checkboxes');
  });
  it('visits two exercise pages in sequence', () => {
    cy.visit('/dropdown');
    cy.get('h3').should('have.text', 'Dropdown List');
    cy.visit('/checkboxes');
    cy.get('h3').should('have.text', 'Checkboxes');
  });
});