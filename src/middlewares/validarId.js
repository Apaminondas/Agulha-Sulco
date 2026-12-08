function validarId(req, res, next) {
  const { id } = req.params;

  if (!/^\d+$/.test(id) || Number(id) <= 0) {
    return res.status(400).json({
      erro: 'ID inválido.',
      detalhe: 'O parâmetro :id deve ser um número inteiro positivo.',
    });
  }

  req.idNumerico = Number(id);
  next();
}

module.exports = validarId;
