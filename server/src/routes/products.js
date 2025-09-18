const express = require('express');
const router = express.Router();
const { list, get, create } = require('../controllers/productsController');
const auth = require('../middleware/auth');

router.get('/', list);
router.get('/:key', get);
router.post('/', auth, create);

module.exports = router;
