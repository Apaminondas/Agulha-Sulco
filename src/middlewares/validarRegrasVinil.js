const ROTACOES_VALIDAS = [33, 45, 78];
const ANO_MINIMO_VINIL = 1948; // Ano do lançamento do primeiro LP moderno de vinil

function validarRegrasVinil(req, res, next) {
  const { artista, anoLancamento, rotacaoRpm } = req.body || {};
  const anoAtual = new Date().getFullYear();

  if (typeof artista !== 'string' || artista.trim().length === 0) {
    return res.status(400).json({
      erro: 'Regra de negócio do tema violada: artista obrigatório.',
      detalhe: 'Informe o nome do artista ou banda do disco de vinil.',
    });
  }

  const anoNumero = Number(anoLancamento);
  if (
    anoLancamento === undefined ||
    anoLancamento === null ||
    anoLancamento === '' ||
    !Number.isInteger(anoNumero) ||
    anoNumero < ANO_MINIMO_VINIL ||
    anoNumero > anoAtual
  ) {
    return res.status(400).json({
      erro: 'Regra de negócio do tema violada: anoLancamento inválido.',
      detalhe: `O ano de lançamento de um disco de vinil deve ser um número inteiro entre ${ANO_MINIMO_VINIL} e ${anoAtual}.`,
    });
  }

  const rpmNumero = Number(rotacaoRpm);
  if (
    rotacaoRpm === undefined ||
    rotacaoRpm === null ||
    rotacaoRpm === '' ||
    !ROTACOES_VALIDAS.includes(rpmNumero)
  ) {
    return res.status(400).json({
      erro: 'Regra de negócio do tema violada: rotacaoRpm inválida.',
      detalhe: `A rotação do disco de vinil deve ser uma das padrões: ${ROTACOES_VALIDAS.join(', ')} RPM.`,
    });
  }

  req.body.artista = artista.trim();
  req.body.anoLancamento = anoNumero;
  req.body.rotacaoRpm = rpmNumero;

  if (typeof req.body.genero === 'string') {
    req.body.genero = req.body.genero.trim();
  }

  next();
}

module.exports = validarRegrasVinil;
