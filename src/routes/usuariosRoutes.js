const express = require('express');
const validarUsuario = require('../middlewares/validarUsuario');
const validarLogin = require('../middlewares/validarLogin');
const {
  USUARIOS_FILE,
  lerJson,
  salvarJson,
  gerarProximoId,
} = require('../utils/jsonStorage');

const router = express.Router();

// POST /usuarios — Cadastro de novos usuários
router.post('/usuarios', validarUsuario, (req, res) => {
  const usuarios = lerJson(USUARIOS_FILE);
  const { nome, email, senha } = req.body;

  const emailJaExiste = usuarios.some(
    (usuario) => usuario.email.toLowerCase() === email.toLowerCase()
  );

  if (emailJaExiste) {
    return res.status(409).json({
      erro: 'E-mail já cadastrado.',
      detalhe: `Já existe um usuário registrado com o e-mail ${email}.`,
    });
  }

  const novoUsuario = {
    id: gerarProximoId(usuarios),
    nome,
    email,
    senha,
  };

  usuarios.push(novoUsuario);
  salvarJson(USUARIOS_FILE, usuarios);

  return res.status(201).json({
    mensagem: 'Usuário cadastrado com sucesso.',
    usuario: {
      id: novoUsuario.id,
      nome: novoUsuario.nome,
      email: novoUsuario.email,
    },
  });
});

// POST /login — Autenticação de usuário (sem expor a senha)
router.post('/login', validarLogin, (req, res) => {
  const usuarios = lerJson(USUARIOS_FILE);
  const { email, senha } = req.body;

  const usuarioEncontrado = usuarios.find(
    (usuario) =>
      usuario.email.toLowerCase() === email.toLowerCase() &&
      usuario.senha === senha
  );

  if (!usuarioEncontrado) {
    return res.status(401).json({
      erro: 'Credenciais inválidas.',
      detalhe: 'E-mail ou senha incorretos.',
    });
  }

  return res.status(200).json({
    mensagem: 'Login realizado com sucesso.',
    usuario: {
      id: usuarioEncontrado.id,
      nome: usuarioEncontrado.nome,
      email: usuarioEncontrado.email,
    },
  });
});

module.exports = router;
