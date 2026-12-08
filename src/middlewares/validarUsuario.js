// Valida os campos obrigatorios no cadastro de usuario (POST /usuarios)
function validarUsuario(req, res, next) {
  const { nome, email, senha } = req.body || {};

  if (typeof nome !== 'string' || nome.trim().length === 0) {
    return res.status(400).json({
      erro: 'Campo obrigatório inválido: nome.',
      detalhe: 'Informe o nome completo do usuário.',
    });
  }

  // Checagem simples para barrar e-mails sem "@"
  if (typeof email !== 'string' || email.trim().length === 0 || !email.includes('@')) {
    return res.status(400).json({
      erro: 'Campo obrigatório inválido: email.',
      detalhe: 'Informe um endereço de e-mail válido contendo "@".',
    });
  }

  if (typeof senha !== 'string' || senha.trim().length === 0) {
    return res.status(400).json({
      erro: 'Campo obrigatório inválido: senha.',
      detalhe: 'Informe uma senha não vazia.',
    });
  }

  // Salva o e-mail sempre em minusculas para evitar duplicidade por caixa alta/baixa
  req.body.nome = nome.trim();
  req.body.email = email.trim().toLowerCase();
  req.body.senha = senha.trim();
  next();
}

module.exports = validarUsuario;
