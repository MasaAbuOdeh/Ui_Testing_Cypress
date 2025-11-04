describe('Class Attribute Page', () => {
  beforeEach(() => {
    cy.visit('https://uitestingplayground.com/classattr');
  });

  it('should display alert when clicking the blue button', () => {
    cy.on('window:alert', (txt) => {
      expect(txt).to.contain('Primary button pressed');
    });
    cy.get('.btn-primary').click();
  });

  it('should NOT show alert if button is not clicked', () => {
    let alertShown = false;

    cy.on('window:alert', () => {
      alertShown = true;
    });

    cy.wrap(null).then(() => {
      expect(alertShown).to.eq(false);
    });
  });
});