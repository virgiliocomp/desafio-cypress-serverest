import { buildUser } from '../../support/factories/userFactory';
import { MESSAGES } from '../../support/constants/messages';
import {
  createUser,
  getUserById,
  deleteUser,
} from '../../support/services/userService';

describe('API - POST /usuarios (cadastro de usuário)', () => {
  const createdUserIds = [];

  after(() => {
    createdUserIds.forEach((id) => deleteUser(id));
  });

  it('Deve cadastrar um novo usuário com sucesso', () => {
    const user = buildUser();

    createUser(user).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body.message).to.eq(MESSAGES.CADASTRO_SUCESSO);
      expect(response.body._id).to.be.a('string').and.not.be.empty;

      createdUserIds.push(response.body._id);

      // Confirma que o usuário foi persistido com os dados enviados
      getUserById(response.body._id).then((getResponse) => {
        expect(getResponse.status).to.eq(200);
        expect(getResponse.body).to.deep.include({
          nome: user.nome,
          email: user.email,
          administrador: user.administrador,
        });
      });
    });
  });

  it('Não deve cadastrar usuário com e-mail já utilizado', () => {
    const user = buildUser();

    createUser(user).then((firstResponse) => {
      expect(firstResponse.status, 'pré-condição: primeiro cadastro').to.eq(201);
      createdUserIds.push(firstResponse.body._id);

      createUser(user).then((secondResponse) => {
        expect(secondResponse.status).to.eq(400);
        expect(secondResponse.body.message).to.eq(MESSAGES.EMAIL_JA_USADO);
        expect(secondResponse.body).to.not.have.property('_id');
      });
    });
  });
});
