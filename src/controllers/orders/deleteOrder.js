const Order = require("../models/Order");

/**
 * DELETE - Deletar um pedido
 * DELETE /order/:orderId
 */
const deleteOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    if (!orderId) {
      return res.status(400).json({ error: "ID do pedido é obrigatório" });
    }

    const order = await Order.findOneAndDelete({ orderId });

    if (!order) {
      return res.status(404).json({ error: "Pedido não encontrado" });
    }

    res.status(200).json({
      message: "Pedido deletado com sucesso",
      data: {
        orderId: order.orderId,
        message: `Pedido ${order.orderId} foi removido do banco de dados`,
      },
    });
  } catch (error) {
    console.error("Erro ao deletar pedido:", error);
    res.status(500).json({
      error: "Erro ao deletar pedido",
      details: error.message,
    });
  }
};

module.exports = deleteOrder;
