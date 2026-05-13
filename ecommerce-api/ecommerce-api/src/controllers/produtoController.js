// src/controllers/produtoController.js

const { v4: uuidv4 } = require('uuid');
const db = require('../models/db');

// GET /produtos - Listar todos os produtos
const listarProdutos = (req, res) => {
  return res.status(200).json({
    sucesso: true,
    dados: db.produtos
  });
};

// GET /produtos/:id - Buscar produto por ID
const buscarProdutoPorId = (req, res) => {
  const { id } = req.params;
  const produto = db.produtos.find(p => p.id === id);

  if (!produto) {
    return res.status(404).json({
      sucesso: false,
      mensagem: `Produto com ID ${id} não encontrado`
    });
  }

  return res.status(200).json({
    sucesso: true,
    dados: produto
  });
};

// POST /produtos - Criar novo produto
const criarProduto = (req, res) => {
  const { nome, descricao, preco, estoque } = req.body;

  if (!nome || preco === undefined || estoque === undefined) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Os campos nome, preco e estoque são obrigatórios'
    });
  }

  if (typeof preco !== 'number' || preco < 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'O preço deve ser um número positivo'
    });
  }

  if (typeof estoque !== 'number' || estoque < 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'O estoque deve ser um número inteiro positivo'
    });
  }

  const novoProduto = {
    id: uuidv4(),
    nome,
    descricao: descricao || '',
    preco,
    estoque
  };

  db.produtos.push(novoProduto);

  return res.status(201).json({
    sucesso: true,
    mensagem: 'Produto criado com sucesso',
    dados: novoProduto
  });
};

// PUT /produtos/:id - Atualizar produto
const atualizarProduto = (req, res) => {
  const { id } = req.params;
  const index = db.produtos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      sucesso: false,
      mensagem: `Produto com ID ${id} não encontrado`
    });
  }

  const { nome, descricao, preco, estoque } = req.body;

  if (preco !== undefined && (typeof preco !== 'number' || preco < 0)) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'O preço deve ser um número positivo'
    });
  }

  if (estoque !== undefined && (typeof estoque !== 'number' || estoque < 0)) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'O estoque deve ser um número inteiro positivo'
    });
  }

  db.produtos[index] = {
    ...db.produtos[index],
    nome: nome ?? db.produtos[index].nome,
    descricao: descricao ?? db.produtos[index].descricao,
    preco: preco ?? db.produtos[index].preco,
    estoque: estoque ?? db.produtos[index].estoque
  };

  return res.status(200).json({
    sucesso: true,
    mensagem: 'Produto atualizado com sucesso',
    dados: db.produtos[index]
  });
};

// DELETE /produtos/:id - Remover produto
const deletarProduto = (req, res) => {
  const { id } = req.params;
  const index = db.produtos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      sucesso: false,
      mensagem: `Produto com ID ${id} não encontrado`
    });
  }

  const removido = db.produtos.splice(index, 1)[0];

  return res.status(200).json({
    sucesso: true,
    mensagem: 'Produto removido com sucesso',
    dados: removido
  });
};

module.exports = {
  listarProdutos,
  buscarProdutoPorId,
  criarProduto,
  atualizarProduto,
  deletarProduto
};
