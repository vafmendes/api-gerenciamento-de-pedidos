const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

/**
 * ROTAS DE PEDIDOS
 *
 * POST   /order                    - Criar novo pedido
 * GET    /order/:orderId           - Obter pedido por ID
 * GET    /order/list               - Listar todos os pedidos
 * PATCH  /order/:orderId           - Atualizar pedido
 * DELETE /order/:orderId           - Deletar pedido
 */

// Rota para criar um novo pedido - OBRIGATÓRIO
router.post("/", orderController.createOrder);

// Rota para listar todos os pedidos - OPCIONAL
// DEVE vir antes da rota GET /:orderId para não conflitar
router.get("/list", orderController.listOrders);

// Rota para obter um pedido específico - OBRIGATÓRIO
router.get("/:orderId", orderController.getOrderById);

// Rota para atualizar um pedido - OPCIONAL
router.patch("/:orderId", orderController.updateOrder);

// Rota para deletar um pedido - OPCIONAL
router.delete("/:orderId", orderController.deleteOrder);

module.exports = router;
