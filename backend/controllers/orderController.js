// controllers/orderController.js
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const sendOrderEmail = require('../utils/sendEmail');

const placeOrder = async (req, res) => {
  try {
    const { shippingAddress } = req.body;

    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart empty' });

    // optional stock validation
    for (const item of cart.items) {
      if (item.product.stock < item.qty) {
        return res.status(400).json({ message: `Not enough stock for ${item.name}` });
      }
    }

    const totalPrice = cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);

    const order = await Order.create({
      user: req.user._id,
      items: cart.items.map(i => ({
        product: i.product._id,
        name: i.name,
        size: i.size,
        qty: i.qty,
        price: i.price
      })),
      totalPrice,
      shippingAddress
    });

    // optional: decrement stock
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.product._id, { $inc: { stock: -item.qty } });
    }

    // clear cart
    cart.items = [];
    await cart.save();

    // send email (fire and forget; handle errors)
    sendOrderEmail(order, req.user).catch(err => console.error('Email error:', err.message));

    res.status(201).json({ message: 'Order placed', orderId: order._id });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { placeOrder, getUserOrders };
