const mongoose = require("mongoose");

// Schema para Items do pedido
const itemSchema = new mongoose.Schema(
  {
    productId: {
      type: Number,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: true },
);

// Schema para Pedido
const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    value: {
      type: Number,
      required: true,
      min: 0,
    },
    creationDate: {
      type: Date,
      required: true,
    },
    items: [itemSchema],
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false,
    versionKey: true, // Mantém o __v automático do Mongoose
  },
);

// Virtual para retornar __v corretamente
orderSchema.set("toJSON", {
  virtuals: true,
  transform: (doc, ret) => {
    return ret;
  },
});

module.exports = mongoose.model("Order", orderSchema);
