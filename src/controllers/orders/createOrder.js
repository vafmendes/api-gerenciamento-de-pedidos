const Order = require("../models/Order");
const {
  transformOrderData,
  transformOrderResponse,
} = require("../utils/orderTransformer");

/**
 * CREATE - Criar um novo pedido
 * POST /order
 */
const createOrder = async (req, res) => {
  try {
    const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

    // Validação básica
    if (
      !numeroPedido ||
      valorTotal === undefined ||
      !dataCriacao ||
      !items ||
      items.length === 0
    ) {
      return res.status(400).json({
        error:
          "Dados incompletos. Campos obrigatórios: numeroPedido, valorTotal, dataCriacao, items",
      });
    }

    // Transformar dados
    const transformedData = transformOrderData(req.body);

    // Verificar se pedido já existe
    const existingOrder = await Order.findOne({
      orderId: transformedData.orderId,
    });
    if (existingOrder) {
      return res.status(409).json({ error: "Pedido já existe" });
    }

    // Criar novo pedido
    const order = new Order(transformedData);
    await order.save();

    res.status(201).json({
      message: "Pedido criado com sucesso",
      data: transformOrderResponse(order),
    });
  } catch (error) {
    console.error("Erro ao criar pedido:", error);
    res.status(500).json({
      error: "Erro ao criar pedido",
      details: error.message,
    });
  }
};

module.exports = createOrder;
