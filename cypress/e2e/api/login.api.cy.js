import { buildUser } from '../../support/factories/userFactory';
import { MESSAGES } from '../../support/constants/messages';
import { deleteUser } from '../../support/services/userService';
import { login } from '../../support/services/authService';

describe('API - POST /login (autenticação)', () => {
  let user;

  before(() => {
    cy.apiCreateUser(buildUser()).then((created) => {
      user = created;
    });
  });

  after(() => {
    if (user?._id) deleteUser(user._id);
  });

  it('Deve autenticar com credenciais válidas e retornar o token de acesso', () => {
    login({ email: user.email, password: user.password }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.message).to.eq(MESSAGES.LOGIN_SUCESSO);
      expect(response.body.authorization)
        .to.be.a('string')
        .and.match(/^Bearer .+/, 'token no formato Bearer');
    });
  });

  it('Não deve autenticar com senha inválida', () => {
    login({ email: user.email, password: 'senha-incorreta' }).then((response) => {
      expect(response.status).to.eq(401);
      expect(response.body.message).to.eq(MESSAGES.LOGIN_INVALIDO);
      expect(response.body).to.not.have.property('authorization');
    });
  });
});
