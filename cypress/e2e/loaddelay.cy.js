describe('Load Delay Page', () => {
  beforeEach(() => {
    cy.visit('https://uitestingplayground.com/loaddelay');
  });

  it('should click the button after it appears', () => {
    cy.get('#ajaxButton', { timeout: 10000 })
      .should('be.visible')
      .click();
  });

  it('should fail if clicked too early', () => {
    cy.get('#ajaxButton', { timeout: 1000 })
      .should('be.visible')
      .click();
  });
});
