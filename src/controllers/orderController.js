/**
 * Order Controller - Centraliza todas as operações CRUD
 *
 * ANTES: Todas as funções em um único arquivo
 * AGORA: Dividido em arquivos separados para melhor organização
 *
 * Estrutura:
 * - createOrder.js  ← CREATE (POST)
 * - readOrder.js    ← READ (GET)
 * - updateOrder.js  ← UPDATE (PATCH)
 * - deleteOrder.js  ← DELETE
 */

// Importar todas as operações CRUD do diretório orders
const orderOperations = require("./orders");

// Exportar todas as funções
module.exports = {
  // CREATE
  createOrder: orderOperations.createOrder,

  // READ
  getOrderById: orderOperations.getOrderById,
  listOrders: orderOperations.listOrders,

  // UPDATE
  updateOrder: orderOperations.updateOrder,

  // DELETE
  deleteOrder: orderOperations.deleteOrder,
};
