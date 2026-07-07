import SignupPage from '../../pages/SignupPage';
import HomePage from '../../pages/HomePage';
import { buildUser } from '../../support/factories/userFactory';
import { MESSAGES } from '../../support/constants/messages';
import { deleteUser } from '../../support/services/userService';
import { login } from '../../support/services/authService';

describe('Frontend - Cadastro de usuário', () => {
  const createdUserIds = [];

  beforeEach(() => {
    SignupPage.visit();
  });

  after(() => {
    // Limpeza da massa de dados criada pelo teste
    createdUserIds.forEach((id) => deleteUser(id));
  });

  it('Deve cadastrar um novo usuário com sucesso e autenticá-lo na loja', () => {
    const user = buildUser({ administrador: 'false' });

    SignupPage.signupWith(user);

    SignupPage.elements
      .alert()
      .should('be.visible')
      .and('contain.text', MESSAGES.CADASTRO_SUCESSO);
    HomePage.assertLoggedIn();

    // Confirma na API que o usuário realmente foi persistido e guarda o id para limpeza
    login({ email: user.email, password: user.password }).then((response) => {
      expect(response.status).to.eq(200);
      cy.request(`${Cypress.env('apiUrl')}/usuarios?email=${user.email}`).then(
        ({ body }) => {
          expect(body.quantidade).to.eq(1);
          createdUserIds.push(body.usuarios[0]._id);
        }
      );
    });
  });

  it('Não deve permitir cadastro com e-mail já utilizado', () => {
    const user = buildUser({ administrador: 'false' });

    // Pré-condição: usuário já existente, criado via API
    cy.apiCreateUser(user).then((created) => createdUserIds.push(created._id));

    SignupPage.signupWith(user);

    SignupPage.elements
      .alert()
      .should('be.visible')
      .and('contain.text', MESSAGES.EMAIL_JA_USADO);
    cy.url().should('include', '/cadastrarusuarios');
  });
});
