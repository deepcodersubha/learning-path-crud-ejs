const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { isAuthenticated } = require('../middleware/auth');

router.get('/', isAuthenticated, productController.getProducts);

module.exports = router;
