const express = require('express');
const cors = require('cors');
const path = require('path');

const { loggerGlobal, NOME_PROJETO } = require('./middlewares/loggerGlobal');
const discosRoutes = require('./routes/discosRoutes');
const usuariosRoutes = require('./routes/usuariosRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Middlewares globais: liberam CORS, leem JSON do body e registram o log no terminal
app.use(cors());
app.use(express.json());
app.use(loggerGlobal);

// 2. Serve os arquivos do front-end diretamente na raiz (http://localhost:3000)
app.use(express.static(path.join(__dirname, '..', 'public')));

// 3. Registra os grupos de rotas da API
app.use('/discos', discosRoutes);
app.use('/', usuariosRoutes);

// 4. Tratamento de erros globais (como JSON quebrado enviado pelo cliente)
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

// Sobe o servidor na porta configurada
app.listen(PORT, () => {
  console.log('====================================================');
  console.log(`  ${NOME_PROJETO}`);
  console.log(`  Servidor rodando em: http://localhost:${PORT}`);
  console.log('====================================================');
});
