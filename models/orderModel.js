import mongoose from "mongoose";

// order item schema — snapshot of product at time of order
const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: {
    type: String,
    required: true  // snapshot of product name
  },
  price: {
    type: Number,
    required: true  // snapshot of price at time of order
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  image: {
    type: String  // snapshot of product image
  }
});

// order schema
const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [orderItemSchema],
  totalAmount: {
    type: Number,
    required: true
  },
  shippingAddress: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, required: true }
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'paid'],
    default: 'unpaid'
  },
  paymentRef: {
    type: String  // transaction reference from payment provider
  }
}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);
export default Order;