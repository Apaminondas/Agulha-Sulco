// Validacao basica dos campos comuns a qualquer produto (nome e preco)
function validarItemPadrao(req, res, next) {
  const { nome, preco } = req.body || {};

  if (typeof nome !== 'string' || nome.trim().length === 0) {
    return res.status(400).json({
      erro: 'Campo obrigatório inválido: nome.',
      detalhe: 'Informe o nome (título) do disco como texto não vazio.',
    });
  }

  // Converte para numero para validar tanto 150 quanto "150.50"
  const precoNumero = Number(preco);
  if (
    preco === undefined ||
    preco === null ||
    preco === '' ||
    Number.isNaN(precoNumero) ||
    precoNumero <= 0
  ) {
    return res.status(400).json({
      erro: 'Campo obrigatório inválido: preco.',
      detalhe: 'O preço do disco deve ser um número maior que zero.',
    });
  }

  // Normaliza os valores antes de seguir para o proximo middleware
  req.body.nome = nome.trim();
  req.body.preco = Number(precoNumero.toFixed(2));
  next();
}

module.exports = validarItemPadrao;
