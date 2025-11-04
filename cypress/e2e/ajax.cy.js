describe('AJAX Data Page', () => {
  beforeEach(() => {
    cy.visit('https://uitestingplayground.com/ajax');
  });

  it('should display new data after clicking AJAX button', () => {
    cy.get('#ajaxButton').click();
    cy.contains('Data loaded with AJAX get request.', { timeout: 15000 })
      .should('be.visible');
  });

  
  it('should not display data without clicking the button', () => {
    cy.contains('Data loaded with AJAX get request.').should('not.exist');
  });
});

