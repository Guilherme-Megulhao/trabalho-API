// src/server.js
// Autor: Guilherme Mergulhão Alfaia Do Carmo - RA: 04197979
// Atividade: Criação de API RESTful para e-commerce - Aula 6: SOA e Microsserviços

const express = require('express');
const produtoRoutes = require('./routes/produtoRoutes');
const clienteRoutes = require('./routes/clienteRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Middleware de log de requisições
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Rota de boas-vindas / health check
app.get('/', (req, res) => {
  res.status(200).json({
    sucesso: true,
    mensagem: 'API de E-commerce funcionando!',
    autor: 'Guilherme Mergulhão Alfaia Do Carmo - RA: 04197979',
    versao: '1.0.0',
    rotas: {
      produtos: '/produtos',
      clientes: '/clientes',
      pedidos: '/pedidos'
    }
  });
});

// Rotas principais
app.use('/produtos', produtoRoutes);
app.use('/clientes', clienteRoutes);
app.use('/pedidos', pedidoRoutes);

// Rota não encontrada (404)
app.use((req, res) => {
  res.status(404).json({
    sucesso: false,
    mensagem: `Rota ${req.method} ${req.url} não encontrada`
  });
});

// Middleware de tratamento de erros
app.use(errorHandler);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📦 Rotas disponíveis:`);
  console.log(`   GET/POST       http://localhost:${PORT}/produtos`);
  console.log(`   GET/PUT/DELETE http://localhost:${PORT}/produtos/:id`);
  console.log(`   GET/POST       http://localhost:${PORT}/clientes`);
  console.log(`   GET/PUT/DELETE http://localhost:${PORT}/clientes/:id`);
  console.log(`   GET/POST       http://localhost:${PORT}/pedidos`);
  console.log(`   GET/PUT/DELETE http://localhost:${PORT}/pedidos/:id\n`);
});

module.exports = app;
