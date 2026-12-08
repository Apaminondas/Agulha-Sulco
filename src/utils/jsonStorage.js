const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const DISCOS_FILE = path.join(DATA_DIR, 'discos.json');
const USUARIOS_FILE = path.join(DATA_DIR, 'usuarios.json');

function lerJson(caminhoArquivo) {
  const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');
  return JSON.parse(conteudo);
}

function salvarJson(caminhoArquivo, dados) {
  fs.writeFileSync(caminhoArquivo, JSON.stringify(dados, null, 2), 'utf-8');
}

function gerarProximoId(lista) {
  if (!Array.isArray(lista) || lista.length === 0) {
    return 1;
  }
  const maiorId = lista.reduce((max, item) => {
    const idAtual = Number(item.id) || 0;
    return idAtual > max ? idAtual : max;
  }, 0);
  return maiorId + 1;
}

module.exports = {
  DATA_DIR,
  DISCOS_FILE,
  USUARIOS_FILE,
  lerJson,
  salvarJson,
  gerarProximoId,
};
