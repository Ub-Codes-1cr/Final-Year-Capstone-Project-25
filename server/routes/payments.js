const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/verifyToken');
const { Gig } = require('../models/Gig');
const { Order } = require('../models/Order');

// Initiate crypto payment
router.post('/crypto/initiate', verifyToken, async (req, res) => {
  try {
    const { gigId, walletAddress, token } = req.body;
    
    // Get gig details
    const gig = await Gig.findById(gigId);
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }

    // Create a new order
    const order = new Order({
      gigId: gig._id,
      buyerId: req.user.id,
      sellerId: gig.userId,
      price: gig.price,
      status: 'pending',
      paymentMethod: 'crypto',
      paymentDetails: {
        token,
        walletAddress,
        status: 'pending'
      }
    });

    await order.save();

    res.status(200).json({
      message: 'Payment initiated successfully',
      orderId: order._id,
      amount: gig.price,
      token
    });
  } catch (error) {
    console.error('Error initiating crypto payment:', error);
    res.status(500).json({ message: 'Error initiating payment', error: error.message });
  }
});

module.exports = router; 