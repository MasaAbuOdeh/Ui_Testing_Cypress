describe('Text Input Page', () => {
  beforeEach(() => {
    cy.visit('https://uitestingplayground.com/textinput');
  });

  it('should change the button text when typing a valid input', () => {
    cy.get('#newButtonName').type('Cypress Test');
    cy.get('#updatingButton').click();
    cy.get('#updatingButton').should('have.text', 'Cypress Test');
  });

  it('should not change the button text if input is empty', () => {
    cy.get('#updatingButton').click();
    cy.get('#updatingButton')
      .should('not.have.text', '')
      .and('contain', "Button That Should Change");
  });
});