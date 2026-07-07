/**
 * Camada de serviço da API de usuários (/usuarios).
 * Encapsula as chamadas HTTP para que os testes não conheçam detalhes de rota.
 */
const apiUrl = () => Cypress.env('apiUrl');

export const createUser = (user, options = {}) =>
  cy.request({
    method: 'POST',
    url: `${apiUrl()}/usuarios`,
    body: user,
    failOnStatusCode: false,
    ...options,
  });

export const getUserById = (id) =>
  cy.request({
    method: 'GET',
    url: `${apiUrl()}/usuarios/${id}`,
    failOnStatusCode: false,
  });

export const deleteUser = (id) =>
  cy.request({
    method: 'DELETE',
    url: `${apiUrl()}/usuarios/${id}`,
    failOnStatusCode: false,
  });
