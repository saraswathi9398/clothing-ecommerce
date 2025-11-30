// routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const { placeOrder, getUserOrders } = require('../controllers/orderController');

router.use(protect);
router.post('/', placeOrder);
router.get('/', getUserOrders);

module.exports = router;
