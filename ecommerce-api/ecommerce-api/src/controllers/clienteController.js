// src/controllers/clienteController.js

const { v4: uuidv4 } = require('uuid');
const db = require('../models/db');

// GET /clientes - Listar todos os clientes
const listarClientes = (req, res) => {
  return res.status(200).json({
    sucesso: true,
    dados: db.clientes
  });
};

// GET /clientes/:id - Buscar cliente por ID
const buscarClientePorId = (req, res) => {
  const { id } = req.params;
  const cliente = db.clientes.find(c => c.id === id);

  if (!cliente) {
    return res.status(404).json({
      sucesso: false,
      mensagem: `Cliente com ID ${id} não encontrado`
    });
  }

  return res.status(200).json({
    sucesso: true,
    dados: cliente
  });
};

// POST /clientes - Criar novo cliente
const criarCliente = (req, res) => {
  const { nome, email, endereco } = req.body;

  if (!nome || !email) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Os campos nome e email são obrigatórios'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Formato de e-mail inválido'
    });
  }

  const emailExistente = db.clientes.find(c => c.email === email);
  if (emailExistente) {
    return res.status(409).json({
      sucesso: false,
      mensagem: 'Já existe um cliente cadastrado com este e-mail'
    });
  }

  const novoCliente = {
    id: uuidv4(),
    nome,
    email,
    endereco: endereco || ''
  };

  db.clientes.push(novoCliente);

  return res.status(201).json({
    sucesso: true,
    mensagem: 'Cliente criado com sucesso',
    dados: novoCliente
  });
};

// PUT /clientes/:id - Atualizar cliente
const atualizarCliente = (req, res) => {
  const { id } = req.params;
  const index = db.clientes.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({
      sucesso: false,
      mensagem: `Cliente com ID ${id} não encontrado`
    });
  }

  const { nome, email, endereco } = req.body;

  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Formato de e-mail inválido'
      });
    }

    const emailExistente = db.clientes.find(c => c.email === email && c.id !== id);
    if (emailExistente) {
      return res.status(409).json({
        sucesso: false,
        mensagem: 'Já existe um cliente cadastrado com este e-mail'
      });
    }
  }

  db.clientes[index] = {
    ...db.clientes[index],
    nome: nome ?? db.clientes[index].nome,
    email: email ?? db.clientes[index].email,
    endereco: endereco ?? db.clientes[index].endereco
  };

  return res.status(200).json({
    sucesso: true,
    mensagem: 'Cliente atualizado com sucesso',
    dados: db.clientes[index]
  });
};

// DELETE /clientes/:id - Remover cliente
const deletarCliente = (req, res) => {
  const { id } = req.params;
  const index = db.clientes.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({
      sucesso: false,
      mensagem: `Cliente com ID ${id} não encontrado`
    });
  }

  const removido = db.clientes.splice(index, 1)[0];

  return res.status(200).json({
    sucesso: true,
    mensagem: 'Cliente removido com sucesso',
    dados: removido
  });
};

module.exports = {
  listarClientes,
  buscarClientePorId,
  criarCliente,
  atualizarCliente,
  deletarCliente
};
