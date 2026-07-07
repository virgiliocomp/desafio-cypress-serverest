# Desafio Técnico QA — Cypress + ServeRest

Testes automatizados E2E (frontend) e de API para a aplicação [ServeRest](https://serverest.dev), desenvolvidos com [Cypress](https://www.cypress.io/) e JavaScript.

- **Frontend testado:** https://front.serverest.dev
- **API testada (Swagger):** https://serverest.dev

## Cenários de teste

### Frontend (E2E) — `cypress/e2e/frontend`

| Spec | Cenário |
| --- | --- |
| `cadastro.cy.js` | Cadastro de novo usuário com sucesso (com validação de persistência via API) e tentativa de cadastro com e-mail duplicado |
| `login.cy.js` | Login com credenciais válidas e tentativa de login com senha inválida |
| `busca-produto.cy.js` | Busca de produto pelo nome na loja (produto criado via API como pré-condição) |

### API — `cypress/e2e/api`

| Spec | Cenário |
| --- | --- |
| `usuarios.api.cy.js` | `POST /usuarios` — cadastro com sucesso (com validação via `GET /usuarios/{id}`) e rejeição de e-mail duplicado |
| `login.api.cy.js` | `POST /login` — autenticação com sucesso (token Bearer) e rejeição de credenciais inválidas |
| `produtos.api.cy.js` | `POST /produtos` — cadastro autenticado como administrador e rejeição de requisição sem token |

## Padrões e boas práticas adotadas

- **Page Object Model (POM):** as telas do frontend são representadas em `cypress/pages`, isolando seletores e ações da lógica dos testes.
- **Camada de serviços (Service Objects):** as chamadas à API ficam em `cypress/support/services`, para que os testes não conheçam detalhes de rotas/headers.
- **Factories de massa de dados:** `cypress/support/factories` gera dados únicos por execução com `@faker-js/faker`, evitando dependência de massa pré-existente e colisões (e-mails/produtos duplicados).
- **Testes independentes e autossuficientes:** cada spec cria suas próprias pré-condições **via API** (mais rápido e estável que criar via interface) e remove a massa criada ao final (`after`).
- **Sem strings mágicas:** mensagens esperadas centralizadas em `cypress/support/constants/messages.js`.
- **Comandos customizados:** `cy.apiCreateUser` e `cy.apiLogin` encapsulam os setups mais comuns.
- **Seletores estáveis:** uso dos atributos `data-testid` expostos pela aplicação.
- **Assertivas claras:** cada teste valida status HTTP, mensagem de retorno e efeito colateral (ex.: persistência confirmada por consulta posterior).

## Estrutura do projeto

```
cypress/
├── e2e/
│   ├── api/                  # Testes de API
│   └── frontend/             # Testes E2E de interface
├── pages/                    # Page Objects
└── support/
    ├── constants/            # Mensagens esperadas da aplicação
    ├── factories/            # Geração de massa de dados (faker)
    ├── services/             # Camada de serviços da API
    ├── commands.js           # Comandos customizados
    └── e2e.js
```

## Como executar

Pré-requisito: [Node.js](https://nodejs.org/) 18+.

```bash
# Instalar as dependências
npm install

# Executar todos os testes em modo headless
npm test

# Executar apenas os testes de frontend
npm run test:frontend

# Executar apenas os testes de API
npm run test:api

# Abrir o Cypress em modo interativo
npm run cy:open
```
