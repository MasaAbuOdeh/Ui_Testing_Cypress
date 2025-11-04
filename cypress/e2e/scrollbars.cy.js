describe('Scrollbars Page', () => {
  beforeEach(() => {
    cy.visit('https://uitestingplayground.com/scrollbars');
  });

  it('should scroll to and click the hidden button', () => {
    cy.get('#scrollButton').scrollIntoView().click();
  });

  it('should not click the button if we do not scroll', () => {
    cy.get('#scrollButton').click({ force: false }).should('not.be.visible');
  });
});
