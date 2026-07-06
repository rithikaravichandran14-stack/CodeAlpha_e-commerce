const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.placeOrder = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart is empty' });
    let total = 0;
    const items = cart.items.map(i => {
      total += i.product.price * i.quantity;
      return {
        product: i.product._id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity
      };
    });
    const order = new Order({ user: req.user._id, items, totalAmount: total });
    await order.save();
    // Reduce stock
    await Promise.all(cart.items.map(async i => {
      const p = await Product.findById(i.product._id);
      p.stock = Math.max(0, p.stock - i.quantity);
      await p.save();
    }));
    // Clear cart
    cart.items = [];
    await cart.save();
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.listOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ orderDate: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
