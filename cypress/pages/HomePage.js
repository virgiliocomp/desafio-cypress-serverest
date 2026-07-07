/**
 * Page Object da Home da loja (/home) — visão do usuário comum.
 */
class HomePage {
  elements = {
    searchInput: () => cy.get('[data-testid="pesquisar"]'),
    searchButton: () => cy.get('[data-testid="botaoPesquisar"]'),
    logoutButton: () => cy.get('[data-testid="logout"]'),
    productCards: () => cy.get('.card'),
  };

  searchProduct(name) {
    this.elements.searchInput().clear().type(name);
    this.elements.searchButton().click();
  }

  assertLoggedIn() {
    cy.url().should('include', '/home');
    this.elements.logoutButton().should('be.visible');
  }
}

export default new HomePage();
