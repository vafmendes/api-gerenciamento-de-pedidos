const Order = require("../models/Order");
const { transformOrderResponse } = require("../utils/orderTransformer");

/**
 * READ - Obter um pedido específico por ID
 * GET /order/:orderId
 */
const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;

    if (!orderId) {
      return res.status(400).json({ error: "ID do pedido é obrigatório" });
    }

    const order = await Order.findOne({ orderId });

    if (!order) {
      return res.status(404).json({ error: "Pedido não encontrado" });
    }

    res.status(200).json({
      message: "Pedido recuperado com sucesso",
      data: transformOrderResponse(order),
    });
  } catch (error) {
    console.error("Erro ao recuperar pedido:", error);
    res.status(500).json({
      error: "Erro ao recuperar pedido",
      details: error.message,
    });
  }
};

/**
 * LIST - Listar todos os pedidos
 * GET /order/list
 */
const listOrders = async (req, res) => {
  try {
    // Suporte a paginação opcional
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const orders = await Order.find()
      .skip(skip)
      .limit(limit)
      .sort({ creationDate: -1 });

    const total = await Order.countDocuments();
    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      message: "Pedidos listados com sucesso",
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
      data: orders.map((order) => transformOrderResponse(order)),
    });
  } catch (error) {
    console.error("Erro ao listar pedidos:", error);
    res.status(500).json({
      error: "Erro ao listar pedidos",
      details: error.message,
    });
  }
};

module.exports = {
  getOrderById,
  listOrders,
};
