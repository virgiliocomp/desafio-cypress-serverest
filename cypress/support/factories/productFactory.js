import { faker } from '@faker-js/faker';

/**
 * Factory de dados de produto.
 * O nome recebe um sufixo único porque a API rejeita produtos duplicados.
 */
export const buildProduct = (overrides = {}) => ({
  nome: `${faker.commerce.productName()} ${faker.string.alphanumeric(8)}`,
  preco: faker.number.int({ min: 10, max: 500 }),
  descricao: faker.commerce.productDescription(),
  quantidade: faker.number.int({ min: 1, max: 100 }),
  ...overrides,
});
