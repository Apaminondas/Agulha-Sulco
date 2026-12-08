// Nome do projeto exibido no log de toda requisicao recebida pela API
const NOME_PROJETO = 'Agulha & Sulco — Loja de Vinis';

// Middleware global para acompanhar no terminal tudo que chega no servidor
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
