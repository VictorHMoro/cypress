describe('Testando LP', () => {
  it('Deve acessar a LP e cadstrar pessoas', () => {
    cy.visit('https://dev-oci-amei.amorsaude.tech/auth/login');
    cy.get(':nth-child(1) > .mat-form-field > .mat-form-field-wrapper > .mat-form-field-flex').type('victor.moro@amorsaude.com');
    cy.get(':nth-child(2) > .mat-form-field > .mat-form-field-wrapper > .mat-form-field-flex > .mat-form-field-infix').type('Vv@914896');
    cy.get('.mat-button-wrapper > .d-flex').click();
    cy.get('.mat-option-text').contains('Unidade Teste / Treinamento').click();
    cy.get('#EntrarUnidade > .mat-button-wrapper').click();
    cy.get('#schedule > .d-block').click();
  });
});