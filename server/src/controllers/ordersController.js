const Order = require('../models/Order');

exports.create = async (req, res) => {
  try {
    const { items, total } = req.body;
    const order = new Order({ user: req.user?.id, items, total });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.list = async (req, res) => {
  try {
    const userOnly = req.query.user === 'true';
    const filter = {};
    if (userOnly && req.user) filter.user = req.user.id;
    const orders = await Order.find(filter).populate('items.product');
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
