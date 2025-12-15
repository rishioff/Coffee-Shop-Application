const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  addAddress,
  updateAddress,
  deleteAddress,
} = require('../controllers/user.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);

router.route('/profile')
  .get(getProfile)
  .put(updateProfile);

router.post('/addresses', addAddress);
router.route('/addresses/:addressId')
  .put(updateAddress)
  .delete(deleteAddress);

module.exports = router;
