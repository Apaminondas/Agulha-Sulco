// Garante que tanto o e-mail quanto a senha vieram preenchidos no POST /login
function validarLogin(req, res, next) {
  const { email, senha } = req.body || {};

  if (typeof email !== 'string' || email.trim().length === 0) {
    return res.status(400).json({
      erro: 'Campo obrigatório ausente: email.',
      detalhe: 'Informe o e-mail para realizar o login.',
    });
  }

  if (typeof senha !== 'string' || senha.trim().length === 0) {
    return res.status(400).json({
      erro: 'Campo obrigatório ausente: senha.',
      detalhe: 'Informe a senha para realizar o login.',
    });
  }

  req.body.email = email.trim().toLowerCase();
  req.body.senha = senha.trim();
  next();
}

module.exports = validarLogin;
