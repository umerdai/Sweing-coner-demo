const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getProfile, listUsers } = require('../controllers/usersController');

router.get('/me', auth, getProfile);
router.get('/', auth, listUsers);

module.exports = router;
