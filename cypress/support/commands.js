import { createUser } from './services/userService';
import { login } from './services/authService';

/**
 * Cria um usuário via API e retorna o usuário criado (com _id).
 * Usado como pré-condição de testes, evitando setup pela interface.
 */
Cypress.Commands.add('apiCreateUser', (user) => {
  createUser(user).then((response) => {
    expect(response.status, 'setup: criação de usuário via API').to.eq(201);
    return cy.wrap({ ...user, _id: response.body._id }, { log: false });
  });
});

/**
 * Autentica via API e retorna o token de autorização (header Authorization).
 */
Cypress.Commands.add('apiLogin', ({ email, password }) => {
  login({ email, password }).then((response) => {
    expect(response.status, 'setup: login via API').to.eq(200);
    return cy.wrap(response.body.authorization, { log: false });
  });
});
