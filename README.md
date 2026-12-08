# Agulha & Sulco — Loja de Discos de Vinil (API REST)

Projeto desenvolvido para a **Atividade Final — Desenvolvimento WEB (Back-End)** da **Universidade Estadual da Paraíba (UEPB — CCBSA / Campus V — ADS)**, ministrada pelo **Prof. Dr. Gabriel de Sá**.

---

## Preview do Front-End

O projeto inclui um front-end completo integrado à API REST (servido em `http://localhost:3000`), com catálogo de discos, busca em tempo real, consulta por ID (`GET /discos/:id`), cadastro/edição/exclusão de vinis e área de cadastro/login de usuários.

![Interface do Front-End — Agulha & Sulco](prints/frontend-catalogo.png)

---

## Tema do Projeto

**Loja de Discos de Vinil — Agulha & Sulco**

- **Recurso principal:** `/discos`
- **Persistência em JSON:** `data/discos.json` e `data/usuarios.json`
- **Campos padrão do recurso:** `id`, `nome`, `preco`
- **Campos específicos do tema:** `artista`, `anoLancamento`, `rotacaoRpm`, `genero`
- **Middleware de regra de negócio exclusivo do tema (`validarRegrasVinil`):**
  - `artista` deve ser preenchido;
  - `anoLancamento` deve ser um número inteiro entre **1948** (ano de criação do primeiro LP moderno de vinil) e o **ano atual**;
  - `rotacaoRpm` deve ser uma rotação padrão de discos de vinil: **33**, **45** ou **78 RPM**.

---

## Integrantes do Grupo

> **Atenção antes de entregar:** substitua os nomes abaixo pelos nomes completos dos integrantes do grupo e atualize também o arquivo [`data/usuarios.json`](data/usuarios.json) para que todos os integrantes constem cadastrados.

- Integrante 1 — *(Substituir pelo Nome Completo)*
- Integrante 2 — *(Substituir pelo Nome Completo)*
- Integrante 3 — *(Substituir pelo Nome Completo)*

---

## Tecnologias Utilizadas

- **Node.js** + **Express**
- **CORS** (`cors`)
- Persistência em disco via módulo nativo `fs` (`data/discos.json` e `data/usuarios.json`)
- **Front-end integrado** em HTML5, CSS3 e JavaScript puro (`public/`)

---

## Como Rodar o Servidor

1. Certifique-se de ter o **Node.js** instalado (`node -v`).
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor:
   ```bash
   npm start
   ```
   *(Para reinício automático durante o desenvolvimento, utilize `npm run dev`.)*
4. Acesse:
   - **Front-end:** `http://localhost:3000`
   - **API:** `http://localhost:3000/discos`

---

## Rotas e Middlewares

### Middlewares Globais (aplicados a todas as rotas)

| Middleware | Descrição |
| --- | --- |
| `cors()` | Libera requisições entre origens diferentes |
| `express.json()` | Interpreta o corpo JSON das requisições |
| `loggerGlobal` | Exibe no terminal `[Agulha & Sulco — Loja de Vinis] [horário] MÉTODO /rota` |

### Rotas da API

| Rota | Middlewares Específicos | Sucesso | Bloqueio / Erros |
| --- | --- | --- | --- |
| `GET /discos` | `verificarArquivo` | `200` | `500` (se `data/discos.json` não existir) |
| `GET /discos/:id` | `validarId`, `verificarArquivo` | `200` | `400` (ID não numérico), `404` (não encontrado), `500` |
| `POST /discos` | `validarItemPadrao`, `validarRegrasVinil` | `201` | `400` (campos obrigatórios ou regra de vinil violada) |
| `PUT /discos/:id` | `validarId`, `validarItemPadrao`, `validarRegrasVinil` | `200` | `400` (ID ou dados inválidos), `404` (não encontrado) |
| `DELETE /discos/:id` | `validarId` | `200` | `400` (ID não numérico), `404` (não encontrado) |
| `POST /usuarios` | `validarUsuario` | `201` | `400` (campos obrigatórios / e-mail sem `@`), `409` (e-mail duplicado) |
| `POST /login` | `validarLogin` | `200` (sem senha) | `400` (campos ausentes), `401` (credenciais inválidas) |

---

## Exemplos de Requisições JSON

### `POST /discos` — Sucesso (`201`)
```json
{
  "nome": "Construção",
  "artista": "Chico Buarque",
  "preco": 239.9,
  "anoLancamento": 1971,
  "rotacaoRpm": 33,
  "genero": "MPB"
}
```

### `POST /discos` — Bloqueio do middleware do tema (`400`)
```json
{
  "nome": "Disco Inválido",
  "artista": "Artista Teste",
  "preco": 150,
  "anoLancamento": 1930,
  "rotacaoRpm": 99
}
```

### `POST /usuarios` — Sucesso (`201`)
```json
{
  "nome": "Maria Silva",
  "email": "maria.silva@uepb.edu.br",
  "senha": "minhasenha123"
}
```

### `POST /login` — Sucesso (`200`)
```json
{
  "email": "integrante1@uepb.edu.br",
  "senha": "123456"
}
```

---

## Estrutura do Projeto

```text
.
├── data/
│   ├── discos.json
│   └── usuarios.json
├── prints/
│   ├── frontend-catalogo.png
│   └── README.md
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── src/
│   ├── middlewares/
│   │   ├── loggerGlobal.js
│   │   ├── validarId.js
│   │   ├── validarItemPadrao.js
│   │   ├── validarLogin.js
│   │   ├── validarRegrasVinil.js
│   │   ├── validarUsuario.js
│   │   └── verificarArquivo.js
│   ├── routes/
│   │   ├── discosRoutes.js
│   │   └── usuariosRoutes.js
│   ├── utils/
│   │   └── jsonStorage.js
│   └── server.js
├── .gitignore
├── package.json
├── postman_collection.json
└── README.md
```

---

## Prints de Testes (Thunder Client / Postman)

As capturas de tela dos testes das rotas (`200`/`201`, bloqueios `400`, login inválido `401` e log global no terminal) ficam organizadas na pasta [`prints/`](prints/README.md).

Para facilitar os testes, importe o arquivo [`postman_collection.json`](postman_collection.json) diretamente no **Postman** ou **Thunder Client**.
