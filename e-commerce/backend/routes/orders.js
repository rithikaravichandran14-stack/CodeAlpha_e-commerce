const express = require('express');
const router = express.Router();
const { placeOrder, listOrders, getOrder } = require('../controllers/orderController');
const { auth } = require('../middleware/auth');

router.post('/place', auth, placeOrder);
router.get('/', auth, listOrders);
router.get('/:id', auth, getOrder);

module.exports = router;
