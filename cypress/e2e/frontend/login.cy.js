import LoginPage from '../../pages/LoginPage';
import HomePage from '../../pages/HomePage';
import { buildUser } from '../../support/factories/userFactory';
import { MESSAGES } from '../../support/constants/messages';
import { deleteUser } from '../../support/services/userService';

describe('Frontend - Login', () => {
  let user;

  before(() => {
    // Pré-condição: usuário válido criado via API (setup fora da interface)
    cy.apiCreateUser(buildUser({ administrador: 'false' })).then((created) => {
      user = created;
    });
  });

  beforeEach(() => {
    LoginPage.visit();
  });

  after(() => {
    if (user?._id) deleteUser(user._id);
  });

  it('Deve autenticar com credenciais válidas e redirecionar para a loja', () => {
    LoginPage.loginWith({ email: user.email, password: user.password });

    HomePage.assertLoggedIn();
  });

  it('Não deve autenticar com senha inválida e deve exibir mensagem de erro', () => {
    LoginPage.loginWith({ email: user.email, password: 'senha-incorreta' });

    LoginPage.elements
      .alert()
      .should('be.visible')
      .and('contain.text', MESSAGES.LOGIN_INVALIDO);
    cy.url().should('include', '/login');
  });
});
