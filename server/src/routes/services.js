const express = require('express');
const router = express.Router();
const { list, get, create, update, remove } = require('../controllers/servicesController');
const auth = require('../middleware/auth');

router.get('/', list);
router.get('/:id', get);
router.post('/', auth, create);
router.put('/:id', auth, update);
router.delete('/:id', auth, remove);

module.exports = router;
