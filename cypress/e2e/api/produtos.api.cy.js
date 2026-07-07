import { buildUser } from '../../support/factories/userFactory';
import { buildProduct } from '../../support/factories/productFactory';
import { MESSAGES } from '../../support/constants/messages';
import { deleteUser } from '../../support/services/userService';
import {
  createProduct,
  getProductById,
  deleteProduct,
} from '../../support/services/productService';

describe('API - POST /produtos (cadastro de produto)', () => {
  let admin;
  let adminToken;
  const createdProductIds = [];

  before(() => {
    // Pré-condição: apenas administradores autenticados podem cadastrar produtos
    cy.apiCreateUser(buildUser({ administrador: 'true' }))
      .then((created) => {
        admin = created;
        return cy.apiLogin({ email: admin.email, password: admin.password });
      })
      .then((token) => {
        adminToken = token;
      });
  });

  after(() => {
    createdProductIds.forEach((id) => deleteProduct(id, adminToken));
    if (admin?._id) deleteUser(admin._id);
  });

  it('Deve cadastrar um produto com sucesso quando autenticado como administrador', () => {
    const product = buildProduct();

    createProduct(product, adminToken).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body.message).to.eq(MESSAGES.CADASTRO_SUCESSO);
      expect(response.body._id).to.be.a('string').and.not.be.empty;

      createdProductIds.push(response.body._id);

      // Confirma que o produto foi persistido com os dados enviados
      getProductById(response.body._id).then((getResponse) => {
        expect(getResponse.status).to.eq(200);
        expect(getResponse.body).to.deep.include({
          nome: product.nome,
          preco: product.preco,
          descricao: product.descricao,
          quantidade: product.quantidade,
        });
      });
    });
  });

  it('Não deve cadastrar produto sem token de autenticação', () => {
    const product = buildProduct();

    createProduct(product, null).then((response) => {
      expect(response.status).to.eq(401);
      expect(response.body.message).to.eq(MESSAGES.TOKEN_AUSENTE);
    });
  });
});
