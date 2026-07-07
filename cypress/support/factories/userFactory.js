import { faker } from '@faker-js/faker';

/**
 * Factory de dados de usuário.
 * Gera massa de dados única por execução, evitando colisão de e-mails
 * entre execuções e entre testes.
 */
export const buildUser = ({ administrador = 'true', ...overrides } = {}) => ({
  nome: faker.person.fullName(),
  email: faker.internet.email({ provider: 'qa.serverest.dev' }).toLowerCase(),
  password: faker.internet.password({ length: 10 }),
  administrador,
  ...overrides,
});
