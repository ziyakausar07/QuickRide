const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getPaymentConfig,
  createPaymentOrder,
  verifyPayment,
} = require('../controllers/paymentController');

// Public config check so the client can verify payment availability before auth.
router.get('/config', getPaymentConfig);
router.post('/create-order', auth, createPaymentOrder);
router.post('/verify', auth, verifyPayment);

module.exports = router;
