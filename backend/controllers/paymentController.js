// Mock payment controller for UPI (PhonePe) and Cash payments.
// Razorpay integration has been removed.

const getPaymentConfig = async (req, res) => {
  // Indicate that UPI is available and cash is always allowed.
  res.json({
    success: true,
    razorpayConfigured: false,
    methods: ['upi', 'cash'],
  });
};

const createPaymentOrder = async (req, res) => {
  try {
    if (req.userRole !== 'rider') {
      return res.status(403).json({ message: 'Only riders can create payment orders' });
    }

    const { amount, method } = req.body;
    if (!Number.isFinite(Number(amount)) || amount <= 0) {
      return res.status(400).json({ message: 'Valid payment amount is required' });
    }

    if (!['upi', 'cash'].includes(method)) {
      return res.status(400).json({ message: 'Invalid payment method' });
    }

    // Mock order object compatible with frontend expectations.
    const mockOrder = {
      id: `mock_order_${Date.now()}`,
      amount: Math.round(Number(amount) * 100), // amount in paise
      currency: req.body.currency || 'INR',
      receipt: req.body.receipt || `quickride_${Date.now()}`,
      method,
    };

    // Dummy keyId required by the UI (not used for real processing).
    const dummyKeyId = 'dummy_key_id';

    res.status(201).json({
      success: true,
      keyId: dummyKeyId,
      order: mockOrder,
    });
  } catch (error) {
    console.error('Create payment order error:', error.message);
    res.status(502).json({ message: error.message || 'Payment order failed' });
  }
};

const verifyPayment = async (req, res) => {
  try {
    if (req.userRole !== 'rider') {
      return res.status(403).json({ message: 'Only riders can verify payments' });
    }

    // In mock mode we simply acknowledge the payment as successful.
    res.json({
      success: true,
      payment: {
        provider: 'upi',
        status: 'paid',
        transactionId: `mock_txn_${Date.now()}`,
        ...req.body,
      },
    });
  } catch (error) {
    console.error('Verify payment error:', error.message);
    res.status(500).json({ message: 'Payment verification failed' });
  }
};

module.exports = {
  getPaymentConfig,
  createPaymentOrder,
  verifyPayment,
};
