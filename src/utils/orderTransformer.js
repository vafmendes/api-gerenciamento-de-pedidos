/**
 * Transforma dados recebidos da request para o formato do banco de dados
 * Input: { numeroPedido, valorTotal, dataCriacao, items: [{idItem, quantidadeItem, valorItem}] }
 * Output: { orderId, value, creationDate, items: [{productId, quantity, price}] }
 */
function transformOrderData(requestData) {
  // Extrair apenas a parte do pedido (sem sufixo -01, -02, etc)
  const orderId = requestData.numeroPedido.split("-")[0];

  // Transformar a data para ISO string
  const creationDate = new Date(requestData.dataCriacao).toISOString();

  // Transformar items
  const transformedItems = requestData.items.map((item) => ({
    productId: parseInt(item.idItem, 10),
    quantity: item.quantidadeItem,
    price: item.valorItem,
  }));

  return {
    orderId,
    value: requestData.valorTotal,
    creationDate,
    items: transformedItems,
  };
}

/**
 * Transforma dados do banco de dados para o formato de response (reverso)
 * Mantém os dados como estão no banco, apenas retornando
 */
function transformOrderResponse(dbData) {
  return {
    orderId: dbData.orderId,
    value: dbData.value,
    creationDate: dbData.creationDate,
    items: dbData.items,
    _id: dbData._id,
    __v: dbData.__v,
  };
}

module.exports = {
  transformOrderData,
  transformOrderResponse,
};
