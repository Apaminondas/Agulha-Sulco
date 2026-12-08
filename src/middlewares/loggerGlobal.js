const NOME_PROJETO = 'Agulha & Sulco — Loja de Vinis';

function loggerGlobal(req, res, next) {
  const agora = new Date();
  const horario = agora.toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'medium',
  });

  console.log(`[${NOME_PROJETO}] [${horario}] ${req.method} ${req.originalUrl}`);
  next();
}

module.exports = { loggerGlobal, NOME_PROJETO };
