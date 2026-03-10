const Order = require("../models/order.model");

async function createOrder(data) {
  const mappedOrder = {
    orderId: data.numeroPedido,
    value: data.valorTotal,
    creationDate: data.dataCriacao,
    items: data.items.map(item => ({
      productId: item.idItem,
      quantity: item.quantidadeItem,
      price: item.valorItem
    }))
  };

  const order = new Order(mappedOrder);
  return await order.save();
}

async function getOrders() {
  return await Order.find();
}

async function getOrderById(orderId) {
  return await Order.findOne({ orderId });
}

async function updateOrder(orderId, data) {
  const mappedData = {};
  if (data.valorTotal !== undefined) mappedData.value = data.valorTotal;
  if (data.status !== undefined) mappedData.status = data.status;
  if (data.items) {
    mappedData.items = data.items.map(item => ({
      productId: item.idItem,
      quantity: item.quantidadeItem,
      price: item.valorItem
    }));
  }

  return await Order.findOneAndUpdate({ orderId }, mappedData, { new: true });
}

async function deleteOrder(orderId) {
  return await Order.findOneAndDelete({ orderId });
}

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder
};