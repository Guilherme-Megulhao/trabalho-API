# 🛒 API RESTful - Sistema de E-commerce

**Autor:** Guilherme Mergulhão Alfaia Do Carmo  
**RA:** 04197979  
**Disciplina:** Aula 6 - SOA e Microsserviços  

---

## 📋 Descrição

API RESTful completa para um sistema de vendas simples, desenvolvida com **Node.js** e **Express.js**, seguindo a arquitetura **MVC** (Model-View-Controller).

O sistema permite gerenciar **Produtos**, **Clientes** e **Pedidos** com dados mockados em memória.

---

## 🏗️ Estrutura do Projeto (MVC)

```
ecommerce-api/
├── src/
│   ├── controllers/
│   │   ├── produtoController.js   # Lógica de negócios - Produtos
│   │   ├── clienteController.js   # Lógica de negócios - Clientes
│   │   └── pedidoController.js    # Lógica de negócios - Pedidos
│   ├── models/
│   │   └── db.js                  # Banco de dados em memória (dados mockados)
│   ├── routes/
│   │   ├── produtoRoutes.js       # Rotas - Produtos
│   │   ├── clienteRoutes.js       # Rotas - Clientes
│   │   └── pedidoRoutes.js        # Rotas - Pedidos
│   ├── middlewares/
│   │   └── errorHandler.js        # Middleware de tratamento de erros
│   └── server.js                  # Ponto de entrada da aplicação
├── package.json
└── README.md
```

---

## 🚀 Como Executar

### Pré-requisitos
- Node.js instalado (v14+)
- npm

### Instalação

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd ecommerce-api

# 2. Instale as dependências
npm install

# 3. Inicie o servidor
npm start

# Ou em modo desenvolvimento (com nodemon)
npm run dev
```

O servidor iniciará em: `http://localhost:3000`

---

## 📦 Endpoints

### 🛍️ Produtos

| Método | Endpoint          | Descrição                    |
|--------|-------------------|------------------------------|
| GET    | `/produtos`       | Listar todos os produtos     |
| GET    | `/produtos/:id`   | Buscar produto por ID        |
| POST   | `/produtos`       | Criar novo produto           |
| PUT    | `/produtos/:id`   | Atualizar produto            |
| DELETE | `/produtos/:id`   | Remover produto              |

**Campos:** `nome`, `descricao`, `preco`, `estoque`

**Exemplo de criação:**
```json
POST /produtos
{
  "nome": "Headset Gamer HyperX",
  "descricao": "Headset com som surround 7.1",
  "preco": 349.90,
  "estoque": 20
}
```

---

### 👤 Clientes

| Método | Endpoint          | Descrição                    |
|--------|-------------------|------------------------------|
| GET    | `/clientes`       | Listar todos os clientes     |
| GET    | `/clientes/:id`   | Buscar cliente por ID        |
| POST   | `/clientes`       | Criar novo cliente           |
| PUT    | `/clientes/:id`   | Atualizar cliente            |
| DELETE | `/clientes/:id`   | Remover cliente              |

**Campos:** `nome`, `email`, `endereco`

**Exemplo de criação:**
```json
POST /clientes
{
  "nome": "Maria Oliveira",
  "email": "maria@email.com",
  "endereco": "Rua Exemplo, 789 - Belém, PA"
}
```

---

### 🧾 Pedidos

| Método | Endpoint          | Descrição                         |
|--------|-------------------|-----------------------------------|
| GET    | `/pedidos`        | Listar todos os pedidos           |
| GET    | `/pedidos/:id`    | Buscar pedido por ID              |
| POST   | `/pedidos`        | Criar novo pedido                 |
| PUT    | `/pedidos/:id`    | Atualizar status do pedido        |
| DELETE | `/pedidos/:id`    | Cancelar pedido (restaura estoque)|

**Status disponíveis:** `pendente`, `confirmado`, `enviado`, `entregue`, `cancelado`

**Exemplo de criação:**
```json
POST /pedidos
{
  "clienteId": "<id-do-cliente>",
  "produtos": [
    { "produtoId": "<id-do-produto>", "quantidade": 2 }
  ]
}
```

**Exemplo de atualização de status:**
```json
PUT /pedidos/:id
{
  "status": "confirmado"
}
```

---

## 🔧 Regras de Negócio

- **Produtos:** preço e estoque devem ser números positivos
- **Clientes:** e-mail deve ter formato válido e ser único no sistema
- **Pedidos:** valida se cliente e produtos existem; verifica estoque disponível; desconta estoque ao criar; restaura estoque ao deletar
- Todos os IDs são gerados automaticamente com **UUID v4**

---

## 📡 Formato das Respostas

Todas as respostas seguem o padrão:

```json
{
  "sucesso": true | false,
  "mensagem": "Descrição do resultado",
  "dados": { ... }
}
```

---

## 🛠️ Tecnologias

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **UUID** - Geração de IDs únicos
- **Arquitetura MVC** - Organização do código
