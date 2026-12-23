describe('Task 2: assertions and commands', () => {
  beforeEach(() => {
    cy.visit('/login');
  });
  it('shows the username field', () => {
    cy.get('#username').should('be.visible');
  });
  it('checks the heading text', () => {
    cy.get('h2').should('have.text', 'Login Page');
  });
  it('checks the password type', () => {
    cy.get('#password').should('have.attr', 'type', 'password');
  });
  it('has no flash initially', () => {
    cy.get('#flash').should('not.exist');
  });
  it('reuses a username alias', () => {
    cy.get('#username').as('username');
    cy.get('@username').type('tomsmith').should('have.value', 'tomsmith');
  });
  it('logs in with the custom command', () => {
    cy.login('tomsmith', 'SuperSecretPassword!');
    cy.url().should('include', '/secure');
    cy.get('#flash').should('contain', 'You logged into a secure area!');
  });
});