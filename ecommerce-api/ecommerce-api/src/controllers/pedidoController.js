// src/controllers/pedidoController.js

const { v4: uuidv4 } = require('uuid');
const db = require('../models/db');

// GET /pedidos - Listar todos os pedidos
const listarPedidos = (req, res) => {
  return res.status(200).json({
    sucesso: true,
    dados: db.pedidos
  });
};

// GET /pedidos/:id - Buscar pedido por ID
const buscarPedidoPorId = (req, res) => {
  const { id } = req.params;
  const pedido = db.pedidos.find(p => p.id === id);

  if (!pedido) {
    return res.status(404).json({
      sucesso: false,
      mensagem: `Pedido com ID ${id} não encontrado`
    });
  }

  return res.status(200).json({
    sucesso: true,
    dados: pedido
  });
};

// POST /pedidos - Criar novo pedido
const criarPedido = (req, res) => {
  const { clienteId, produtos } = req.body;

  // Validações básicas
  if (!clienteId || !produtos || !Array.isArray(produtos) || produtos.length === 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Os campos clienteId e produtos (array não vazio) são obrigatórios'
    });
  }

  // Verificar se o cliente existe
  const cliente = db.clientes.find(c => c.id === clienteId);
  if (!cliente) {
    return res.status(404).json({
      sucesso: false,
      mensagem: `Cliente com ID ${clienteId} não encontrado`
    });
  }

  // Validar e processar os produtos do pedido
  const itensPedido = [];
  let totalPedido = 0;

  for (const item of produtos) {
    const { produtoId, quantidade } = item;

    if (!produtoId || !quantidade || typeof quantidade !== 'number' || quantidade <= 0) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Cada item deve ter produtoId e quantidade (número positivo)'
      });
    }

    const produto = db.produtos.find(p => p.id === produtoId);
    if (!produto) {
      return res.status(404).json({
        sucesso: false,
        mensagem: `Produto com ID ${produtoId} não encontrado`
      });
    }

    if (produto.estoque < quantidade) {
      return res.status(400).json({
        sucesso: false,
        mensagem: `Estoque insuficiente para o produto "${produto.nome}". Disponível: ${produto.estoque}`
      });
    }

    // Subtrai do estoque
    produto.estoque -= quantidade;

    const subtotal = produto.preco * quantidade;
    totalPedido += subtotal;

    itensPedido.push({
      produtoId: produto.id,
      nomeProduto: produto.nome,
      precoUnitario: produto.preco,
      quantidade,
      subtotal
    });
  }

  const novoPedido = {
    id: uuidv4(),
    clienteId: cliente.id,
    nomeCliente: cliente.nome,
    produtos: itensPedido,
    total: parseFloat(totalPedido.toFixed(2)),
    status: 'pendente',
    criadoEm: new Date().toISOString()
  };

  db.pedidos.push(novoPedido);

  return res.status(201).json({
    sucesso: true,
    mensagem: 'Pedido criado com sucesso',
    dados: novoPedido
  });
};

// PUT /pedidos/:id - Atualizar status do pedido
const atualizarStatusPedido = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const statusValidos = ['pendente', 'confirmado', 'enviado', 'entregue', 'cancelado'];

  if (!status || !statusValidos.includes(status)) {
    return res.status(400).json({
      sucesso: false,
      mensagem: `Status inválido. Use um dos seguintes: ${statusValidos.join(', ')}`
    });
  }

  const index = db.pedidos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      sucesso: false,
      mensagem: `Pedido com ID ${id} não encontrado`
    });
  }

  db.pedidos[index].status = status;
  db.pedidos[index].atualizadoEm = new Date().toISOString();

  return res.status(200).json({
    sucesso: true,
    mensagem: 'Status do pedido atualizado com sucesso',
    dados: db.pedidos[index]
  });
};

// DELETE /pedidos/:id - Cancelar/remover pedido
const deletarPedido = (req, res) => {
  const { id } = req.params;
  const index = db.pedidos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      sucesso: false,
      mensagem: `Pedido com ID ${id} não encontrado`
    });
  }

  // Devolve os itens ao estoque
  const pedido = db.pedidos[index];
  for (const item of pedido.produtos) {
    const produto = db.produtos.find(p => p.id === item.produtoId);
    if (produto) {
      produto.estoque += item.quantidade;
    }
  }

  const removido = db.pedidos.splice(index, 1)[0];

  return res.status(200).json({
    sucesso: true,
    mensagem: 'Pedido cancelado e removido com sucesso. Estoque restaurado.',
    dados: removido
  });
};

module.exports = {
  listarPedidos,
  buscarPedidoPorId,
  criarPedido,
  atualizarStatusPedido,
  deletarPedido
};
