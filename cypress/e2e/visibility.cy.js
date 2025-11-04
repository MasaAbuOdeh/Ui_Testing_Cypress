describe('Visibility Page', () => {
  beforeEach(() => {
    cy.visit('https://uitestingplayground.com/visibility');
  });

  it('should click the visible button only', () => {
    cy.get('#visibleButton').click();
  });

  it('should confirm the hidden button is not visible', () => {
    cy.get('#removedButton')
      .should('exist')
      .and('not.be.visible');
  });
});

