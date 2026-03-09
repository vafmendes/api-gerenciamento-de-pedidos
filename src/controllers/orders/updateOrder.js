const Order = require("../models/Order");
const {
  transformOrderData,
  transformOrderResponse,
} = require("../utils/orderTransformer");

/**
 * UPDATE - Atualizar um pedido
 * PATCH /order/:orderId
 */
const updateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const updateData = req.body;

    if (!orderId) {
      return res.status(400).json({ error: "ID do pedido é obrigatório" });
    }

    // Campos permitidos para atualização
    const allowedFields = ["value", "creationDate", "items"];
    const updates = {};

    allowedFields.forEach((field) => {
      if (updateData[field] !== undefined) {
        updates[field] = updateData[field];
      }
    });

    // Se houver transformação necessária nos dados recebidos
    if (
      updateData.numeroPedido ||
      updateData.valorTotal ||
      updateData.dataCriacao ||
      updateData.items
    ) {
      const transformed = transformOrderData({
        numeroPedido: updateData.numeroPedido || orderId,
        valorTotal: updateData.valorTotal || undefined,
        dataCriacao: updateData.dataCriacao || new Date().toISOString(),
        items: updateData.items || [],
      });
      Object.assign(updates, transformed);
    }

    updates.updatedAt = new Date();

    const order = await Order.findOneAndUpdate({ orderId }, updates, {
      new: true,
      runValidators: true,
    });

    if (!order) {
      return res.status(404).json({ error: "Pedido não encontrado" });
    }

    res.status(200).json({
      message: "Pedido atualizado com sucesso",
      data: transformOrderResponse(order),
    });
  } catch (error) {
    console.error("Erro ao atualizar pedido:", error);
    res.status(500).json({
      error: "Erro ao atualizar pedido",
      details: error.message,
    });
  }
};

module.exports = updateOrder;
