const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getOrder,
  updateOrderStatus,
  cancelOrder,
} = require('../controllers/order.controller');
const { protect, admin } = require('../middleware/auth.middleware');

router.use(protect);

router.route('/')
  .post(createOrder)
  .get(getMyOrders);

router.get('/:id', getOrder);
router.put('/:id/status', admin, updateOrderStatus);
router.put('/:id/cancel', cancelOrder);

module.exports = router;
