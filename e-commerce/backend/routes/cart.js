const express = require('express');
const router = express.Router();
const { getCart, addToCart, updateItem, removeItem } = require('../controllers/cartController');
const { auth } = require('../middleware/auth');

router.get('/', auth, getCart);
router.post('/add', auth, addToCart);
router.put('/update', auth, updateItem);
router.delete('/remove/:productId', auth, removeItem);

module.exports = router;
