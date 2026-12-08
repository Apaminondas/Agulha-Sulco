const fs = require('fs');
const { DISCOS_FILE } = require('../utils/jsonStorage');

function verificarArquivo(req, res, next) {
  if (!fs.existsSync(DISCOS_FILE)) {
    return res.status(500).json({
      erro: 'Arquivo de dados não encontrado no servidor.',
      detalhe: 'O arquivo data/discos.json não existe no disco.',
    });
  }
  next();
}

module.exports = verificarArquivo;
