const Product = require('../models/Product');

exports.list = async (req, res) => {
  try {
    const q = req.query.q || '';
    const category = req.query.category;
    const maxPrice = req.query.maxPrice ? Number(req.query.maxPrice) : null;

    let filter = {};
    if (q) filter.$or = [ { title: new RegExp(q, 'i') }, { description: new RegExp(q, 'i') }, { 'attributes.color': new RegExp(q, 'i') } ];
    if (category) filter.category = category;
    if (maxPrice != null) filter.price = { $lte: maxPrice };

    const products = await Product.find(filter).limit(200);
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.get = async (req, res) => {
  try {
    const p = await Product.findOne({ key: req.params.key });
    if (!p) return res.status(404).json({ msg: 'Not found' });
    res.json(p);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.create = async (req, res) => {
  try {
    const p = new Product(req.body);
    await p.save();
    res.status(201).json(p);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
