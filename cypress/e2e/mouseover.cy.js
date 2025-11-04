describe('Mouse Over Page', () => {
  beforeEach(() => {
    cy.visit('https://uitestingplayground.com/mouseover');
  });

  it('should click the button revealed on mouse over', () => {
    cy.get('#div2').trigger('mouseover');
    cy.get('#clickMe').click();
  });

  it('should fail to click the hidden button without mouse over', () => {
    cy.get('#clickMe').click({ force: false }).should('not.be.visible');
  });
});
