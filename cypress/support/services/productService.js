/**
 * Camada de serviço da API de produtos (/produtos).
 */
const apiUrl = () => Cypress.env('apiUrl');

export const createProduct = (product, token) =>
  cy.request({
    method: 'POST',
    url: `${apiUrl()}/produtos`,
    body: product,
    headers: token ? { Authorization: token } : {},
    failOnStatusCode: false,
  });

export const getProductById = (id) =>
  cy.request({
    method: 'GET',
    url: `${apiUrl()}/produtos/${id}`,
    failOnStatusCode: false,
  });

export const deleteProduct = (id, token) =>
  cy.request({
    method: 'DELETE',
    url: `${apiUrl()}/produtos/${id}`,
    headers: token ? { Authorization: token } : {},
    failOnStatusCode: false,
  });
