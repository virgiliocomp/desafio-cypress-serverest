/**
 * Camada de serviço da API de autenticação (/login).
 */
const apiUrl = () => Cypress.env('apiUrl');

export const login = (credentials) =>
  cy.request({
    method: 'POST',
    url: `${apiUrl()}/login`,
    body: credentials,
    failOnStatusCode: false,
  });
