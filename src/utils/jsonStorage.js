const fs = require('fs');
const path = require('path');

// Centraliza os caminhos da pasta data/ para evitar repetir path.join nas rotas
const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const DISCOS_FILE = path.join(DATA_DIR, 'discos.json');
const USUARIOS_FILE = path.join(DATA_DIR, 'usuarios.json');

// Le o arquivo JSON do disco e converte para objeto/array JS
function lerJson(caminhoArquivo) {
  const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');
  return JSON.parse(conteudo);
}

// Salva os dados formatados com 2 espacos para facilitar a leitura do arquivo
function salvarJson(caminhoArquivo, dados) {
  fs.writeFileSync(caminhoArquivo, JSON.stringify(dados, null, 2), 'utf-8');
}

// Gera o proximo ID baseado no maior ID atual (evita duplicar ID se algum item for removido)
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
