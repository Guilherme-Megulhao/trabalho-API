// src/middlewares/errorHandler.js

const errorHandler = (err, req, res, next) => {
  console.error(`[ERRO] ${err.message}`);

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'JSON inválido no corpo da requisição'
    });
  }

  return res.status(500).json({
    sucesso: false,
    mensagem: 'Erro interno do servidor',
    erro: err.message
  });
};

module.exports = errorHandler;
