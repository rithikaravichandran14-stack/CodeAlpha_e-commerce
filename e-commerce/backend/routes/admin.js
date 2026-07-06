const express = require('express');
const router = express.Router();
const { createProduct, updateProduct, deleteProduct } = require('../controllers/adminController');
const { auth, admin } = require('../middleware/auth');

router.post('/products', auth, admin, createProduct);
router.put('/products/:id', auth, admin, updateProduct);
router.delete('/products/:id', auth, admin, deleteProduct);

module.exports = router;
