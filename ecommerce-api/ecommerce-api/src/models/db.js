// src/models/db.js
// Banco de dados em memória com dados mockados

const { v4: uuidv4 } = require('uuid');

const db = {
  produtos: [
    {
      id: uuidv4(),
      nome: 'Notebook Dell Inspiron 15',
      descricao: 'Notebook com processador Intel Core i5, 8GB RAM, 256GB SSD',
      preco: 3499.99,
      estoque: 15
    },
    {
      id: uuidv4(),
      nome: 'Mouse Logitech MX Master 3',
      descricao: 'Mouse sem fio ergonômico com scroll de alta precisão',
      preco: 399.90,
      estoque: 42
    },
    {
      id: uuidv4(),
      nome: 'Teclado Mecânico Redragon',
      descricao: 'Teclado mecânico RGB com switches Red, ABNT2',
      preco: 249.90,
      estoque: 30
    }
  ],

  clientes: [
    {
      id: uuidv4(),
      nome: 'Ana Lima',
      email: 'ana.lima@email.com',
      endereco: 'Rua das Flores, 123 - São Paulo, SP'
    },
    {
      id: uuidv4(),
      nome: 'Carlos Souza',
      email: 'carlos.souza@email.com',
      endereco: 'Av. Brasil, 456 - Rio de Janeiro, RJ'
    }
  ],

  pedidos: []
};

module.exports = db;
