/**
 * Page Object da tela de Login (/login).
 */
class LoginPage {
  elements = {
    emailInput: () => cy.get('[data-testid="email"]'),
    passwordInput: () => cy.get('[data-testid="senha"]'),
    submitButton: () => cy.get('[data-testid="entrar"]'),
    signupLink: () => cy.get('[data-testid="cadastrar"]'),
    alert: () => cy.get('.alert'),
  };

  visit() {
    cy.visit('/login');
  }

  fillForm({ email, password }) {
    if (email) this.elements.emailInput().clear().type(email);
    if (password) this.elements.passwordInput().clear().type(password, { log: false });
  }

  submit() {
    this.elements.submitButton().click();
  }

  loginWith(credentials) {
    this.fillForm(credentials);
    this.submit();
  }
}

export default new LoginPage();
