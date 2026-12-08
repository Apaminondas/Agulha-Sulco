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

// POST /usuarios — cadastra novos usuarios (incluindo os integrantes do grupo)
router.post('/usuarios', validarUsuario, (req, res) => {
  const usuarios = lerJson(USUARIOS_FILE);
  const { nome, email, senha } = req.body;

  // Impede dois usuarios com o mesmo e-mail no usuarios.json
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

  // Devolve os dados do usuario criado sem expor a senha
  return res.status(201).json({
    mensagem: 'Usuário cadastrado com sucesso.',
    usuario: {
      id: novoUsuario.id,
      nome: novoUsuario.nome,
      email: novoUsuario.email,
    },
  });
});

// POST /login — confere e-mail e senha no usuarios.json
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

  // Nunca retornamos a senha na resposta do login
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
