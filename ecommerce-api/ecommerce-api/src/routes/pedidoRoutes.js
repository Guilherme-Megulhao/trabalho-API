// src/routes/pedidoRoutes.js

const express = require('express');
const router = express.Router();
const {
  listarPedidos,
  buscarPedidoPorId,
  criarPedido,
  atualizarStatusPedido,
  deletarPedido
} = require('../controllers/pedidoController');

router.get('/', listarPedidos);
router.get('/:id', buscarPedidoPorId);
router.post('/', criarPedido);
router.put('/:id', atualizarStatusPedido);
router.delete('/:id', deletarPedido);

module.exports = router;
