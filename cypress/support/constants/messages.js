/**
 * Mensagens retornadas pela aplicação ServeRest (API e frontend).
 * Centralizadas para evitar strings mágicas espalhadas pelos testes.
 */
export const MESSAGES = {
  CADASTRO_SUCESSO: 'Cadastro realizado com sucesso',
  LOGIN_SUCESSO: 'Login realizado com sucesso',
  EMAIL_JA_USADO: 'Este email já está sendo usado',
  LOGIN_INVALIDO: 'Email e/ou senha inválidos',
  REGISTRO_EXCLUIDO: 'Registro excluído com sucesso',
  TOKEN_AUSENTE:
    'Token de acesso ausente, inválido, expirado ou usuário do token não existe mais',
};
