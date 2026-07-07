import LoginPage from '../../pages/LoginPage';
import HomePage from '../../pages/HomePage';
import { buildUser } from '../../support/factories/userFactory';
import { buildProduct } from '../../support/factories/productFactory';
import { deleteUser } from '../../support/services/userService';
import {
  createProduct,
  deleteProduct,
} from '../../support/services/productService';

describe('Frontend - Busca de produto na loja', () => {
  let admin;
  let adminToken;
  let customer;
  let product;

  before(() => {
    // Pré-condição: produto criado via API por um admin,
    // e um usuário comum para navegar na loja.
    cy.apiCreateUser(buildUser({ administrador: 'false' })).then((created) => {
      customer = created;
    });

    cy.apiCreateUser(buildUser({ administrador: 'true' }))
      .then((created) => {
        admin = created;
        return cy.apiLogin({ email: admin.email, password: admin.password });
      })
      .then((token) => {
        adminToken = token;
        product = buildProduct();
        return createProduct(product, token);
      })
      .then((response) => {
        expect(response.status, 'setup: criação de produto via API').to.eq(201);
        product._id = response.body._id;
      });
  });

  after(() => {
    if (product?._id) deleteProduct(product._id, adminToken);
    if (admin?._id) deleteUser(admin._id);
    if (customer?._id) deleteUser(customer._id);
  });

  it('Deve encontrar um produto pelo nome na busca da loja', () => {
    LoginPage.visit();
    LoginPage.loginWith({ email: customer.email, password: customer.password });
    HomePage.assertLoggedIn();

    HomePage.searchProduct(product.nome);

    HomePage.elements
      .productCards()
      .should('have.length', 1)
      .and('contain.text', product.nome);
  });
});
