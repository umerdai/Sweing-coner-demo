const Service = require('../models/Service');

exports.list = async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.get = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ msg: 'Not found' });
    res.json(service);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.create = async (req, res) => {
  try {
    const s = new Service(req.body);
    await s.save();
    res.status(201).json(s);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.update = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(service);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.remove = async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
