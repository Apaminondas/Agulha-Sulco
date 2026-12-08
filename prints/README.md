# Prints de Testes (Quesito 9)

Salve nesta pasta (`prints/`) as capturas de tela do **Thunder Client** ou **Postman** exigidas no enunciado da Atividade Final:

1. **Sucesso — Discos (`200` / `201`)**:
   - `GET /discos` (`200`)
   - `GET /discos/1` (`200`)
   - `POST /discos` (`201`)
   - `PUT /discos/:id` (`200`)
   - `DELETE /discos/:id` (`200`)
2. **Sucesso — Usuários e Login com dados dos integrantes (`201` / `200`)**:
   - `POST /usuarios` (`201`) cadastrando um integrante do grupo
   - `POST /login` (`200`) fazendo login com os dados de um integrante (mostrando que a senha não é exposta)
3. **Bloqueios por Middleware (`400`)**:
   - `GET /discos/abc` (`400` — `validarId`)
   - `POST /discos` com preço `<= 0` ou nome vazio (`400` — `validarItemPadrao`)
   - `POST /discos` com `rotacaoRpm: 99` ou `anoLancamento: 1920` (`400` — `validarRegrasVinil`, middleware exclusivo do tema)
   - `POST /usuarios` com e-mail sem `@` (`400` — `validarUsuario`)
   - `POST /login` faltando `senha` (`400` — `validarLogin`)
4. **Login Inválido (`401`)**:
   - `POST /login` com senha incorreta (`401`)
5. **Terminal com Log Global**:
   - Print do terminal rodando `npm start` exibindo as requisições no formato:
     `[Agulha & Sulco — Loja de Vinis] [DD/MM/AAAA, HH:MM:SS] MÉTODO /rota`

> **Dica:** Você pode importar o arquivo `postman_collection.json` (na raiz do projeto) diretamente no **Postman** ou **Thunder Client** para disparar todas essas requisições em segundos.
