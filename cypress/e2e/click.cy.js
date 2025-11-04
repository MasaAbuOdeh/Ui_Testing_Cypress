describe('Click Page', () => {
  beforeEach(() => {
    cy.visit('https://uitestingplayground.com/click');
  });

  it('should show message after single click', () => {
    cy.get('#badButton').click();
    cy.get('#badButtonMessage').should('contain', 'Clicked!');
  });

  it('should not show message without clicking', () => {
    cy.get('#badButtonMessage').should('not.exist');
  });

  it('should show message after double click', () => {
    cy.get('#doubleClick').dblclick();
    cy.get('#doubleClickMessage').should('contain', 'Double Clicked!');
  });

  it('should not show message without double clicking', () => {
    cy.get('#doubleClickMessage').should('not.exist');
  });

  it('should show message after right click', () => {
    cy.get('#rightClick').rightclick();
    cy.get('#rightClickMessage').should('contain', 'Right Clicked!');
  });

  it('should not show message without right click', () => {
    cy.get('#rightClickMessage').should('not.exist');
  });
});
