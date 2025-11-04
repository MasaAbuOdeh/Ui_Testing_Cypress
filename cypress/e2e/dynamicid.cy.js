describe('Dynamic ID Page', () => {
  beforeEach(() => {
    cy.visit('https://uitestingplayground.com/dynamicid');
  });

  it('should click the button even though the ID is dynamic', () => {
    cy.contains('Button with Dynamic ID').click();
  });

  it('should fail to find the button if searched by fixed ID', () => {
    cy.get('#button').should('not.exist');
  });
});
