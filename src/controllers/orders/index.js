/**
 * Order Controller - Arquivo Principal
 * Importa e exporta todas as operações CRUD
 */

const createOrder = require("./createOrder");
const { getOrderById, listOrders } = require("./readOrder");
const updateOrder = require("./updateOrder");
const deleteOrder = require("./deleteOrder");

module.exports = {
  // CREATE
  createOrder,

  // READ
  getOrderById,
  listOrders,

  // UPDATE
  updateOrder,

  // DELETE
  deleteOrder,
};
