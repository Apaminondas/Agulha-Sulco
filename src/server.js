const express = require('express');
const cors = require('cors');
const path = require('path');

const { loggerGlobal, NOME_PROJETO } = require('./middlewares/loggerGlobal');
const discosRoutes = require('./routes/discosRoutes');
const usuariosRoutes = require('./routes/usuariosRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globais obrigatórios
app.use(cors());
app.use(express.json());
app.use(loggerGlobal);

// Front-end estático (bônus)
app.use(express.static(path.join(__dirname, '..', 'public')));

// Rotas da API
app.use('/discos', discosRoutes);
app.use('/', usuariosRoutes);

// Tratamento para JSON malformado no corpo da requisição
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({
      erro: 'JSON inválido no corpo da requisição.',
      detalhe: 'Verifique a sintaxe do JSON enviado.',
    });
  }
  console.error(`[${NOME_PROJETO}] Erro interno:`, err);
  return res.status(500).json({
    erro: 'Erro interno do servidor.',
  });
});

app.listen(PORT, () => {
  console.log('====================================================');
  console.log(`  ${NOME_PROJETO}`);
  console.log(`  Servidor rodando em: http://localhost:${PORT}`);
  console.log('====================================================');
});
