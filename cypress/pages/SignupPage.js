/**
 * Page Object da tela de Cadastro de usuário (/cadastrarusuarios).
 */
class SignupPage {
  elements = {
    nameInput: () => cy.get('[data-testid="nome"]'),
    emailInput: () => cy.get('[data-testid="email"]'),
    passwordInput: () => cy.get('[data-testid="password"]'),
    adminCheckbox: () => cy.get('[data-testid="checkbox"]'),
    submitButton: () => cy.get('[data-testid="cadastrar"]'),
    alert: () => cy.get('.alert'),
  };

  visit() {
    cy.visit('/cadastrarusuarios');
  }

  fillForm({ nome, email, password, administrador }) {
    if (nome) this.elements.nameInput().clear().type(nome);
    if (email) this.elements.emailInput().clear().type(email);
    if (password) this.elements.passwordInput().clear().type(password, { log: false });
    if (administrador === 'true') this.elements.adminCheckbox().check();
  }

  submit() {
    this.elements.submitButton().click();
  }

  signupWith(user) {
    this.fillForm(user);
    this.submit();
  }
}

export default new SignupPage();
