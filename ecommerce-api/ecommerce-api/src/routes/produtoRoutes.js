// src/routes/produtoRoutes.js

const express = require('express');
const router = express.Router();
const {
  listarProdutos,
  buscarProdutoPorId,
  criarProduto,
  atualizarProduto,
  deletarProduto
} = require('../controllers/produtoController');

router.get('/', listarProdutos);
router.get('/:id', buscarProdutoPorId);
router.post('/', criarProduto);
router.put('/:id', atualizarProduto);
router.delete('/:id', deletarProduto);

module.exports = router;
