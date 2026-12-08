const express = require('express');
const verificarArquivo = require('../middlewares/verificarArquivo');
const validarId = require('../middlewares/validarId');
const validarItemPadrao = require('../middlewares/validarItemPadrao');
const validarRegrasVinil = require('../middlewares/validarRegrasVinil');
const {
  DISCOS_FILE,
  lerJson,
  salvarJson,
  gerarProximoId,
} = require('../utils/jsonStorage');

const router = express.Router();

// GET /discos — Listagem de todos os discos
router.get('/', verificarArquivo, (req, res) => {
  const discos = lerJson(DISCOS_FILE);
  return res.status(200).json(discos);
});

// GET /discos/:id — Busca de disco por ID
router.get('/:id', validarId, verificarArquivo, (req, res) => {
  const discos = lerJson(DISCOS_FILE);
  const disco = discos.find((item) => Number(item.id) === req.idNumerico);

  if (!disco) {
    return res.status(404).json({
      erro: 'Disco não encontrado.',
      detalhe: `Nenhum disco com ID ${req.idNumerico} foi encontrado no catálogo.`,
    });
  }

  return res.status(200).json(disco);
});

// POST /discos — Cadastro de novo disco de vinil
router.post('/', validarItemPadrao, validarRegrasVinil, (req, res) => {
  const discos = lerJson(DISCOS_FILE);
  const { nome, artista, preco, anoLancamento, rotacaoRpm, genero } = req.body;

  const novoDisco = {
    id: gerarProximoId(discos),
    nome,
    artista,
    preco,
    anoLancamento,
    rotacaoRpm,
    genero: genero || 'Não informado',
  };

  discos.push(novoDisco);
  salvarJson(DISCOS_FILE, discos);

  return res.status(201).json(novoDisco);
});

// PUT /discos/:id — Edição de disco existente
router.put('/:id', validarId, validarItemPadrao, validarRegrasVinil, (req, res) => {
  const discos = lerJson(DISCOS_FILE);
  const indice = discos.findIndex((item) => Number(item.id) === req.idNumerico);

  if (indice === -1) {
    return res.status(404).json({
      erro: 'Disco não encontrado.',
      detalhe: `Não foi possível atualizar: disco com ID ${req.idNumerico} não existe.`,
    });
  }

  const { nome, artista, preco, anoLancamento, rotacaoRpm, genero } = req.body;
  const discoAtualizado = {
    id: req.idNumerico,
    nome,
    artista,
    preco,
    anoLancamento,
    rotacaoRpm,
    genero: genero || discos[indice].genero || 'Não informado',
  };

  discos[indice] = discoAtualizado;
  salvarJson(DISCOS_FILE, discos);

  return res.status(200).json(discoAtualizado);
});

// DELETE /discos/:id — Exclusão de disco por ID
router.delete('/:id', validarId, (req, res) => {
  const discos = lerJson(DISCOS_FILE);
  const indice = discos.findIndex((item) => Number(item.id) === req.idNumerico);

  if (indice === -1) {
    return res.status(404).json({
      erro: 'Disco não encontrado.',
      detalhe: `Não foi possível remover: disco com ID ${req.idNumerico} não existe.`,
    });
  }

  const [discoRemovido] = discos.splice(indice, 1);
  salvarJson(DISCOS_FILE, discos);

  return res.status(200).json({
    mensagem: 'Disco removido com sucesso.',
    disco: discoRemovido,
  });
});

module.exports = router;
