const express = require('express');
const router = express.Router();
const unifiedAuth = require('../middleware/unifiedAuth');
const { CustomException } = require('../utils/errorHandler');
const Order = require('../models/order.model');
const Gig = require('../models/gig.model');

router.post('/initiate-crypto-payment', unifiedAuth, async (req, res, next) => {
    try {
        const { gigId, buyerWalletAddress, sellerWalletAddress } = req.body;
        const buyerId = req.user._id;

        if (!buyerWalletAddress || !sellerWalletAddress) {
            throw new CustomException('Wallet addresses are required', 400);
        }

        // Fetch gig details
        const gig = await Gig.findById(gigId);
        if (!gig) {
            throw new CustomException('Gig not found', 404);
        }

        // Create new order
        const order = new Order({
            gigID: gigId,
            image: gig.cover,
            title: gig.title,
            price: gig.price,
            buyerID: buyerId,
            sellerID: gig.userID,
            paymentMethod: 'crypto',
            paymentDetails: {
                token: 'SOL', // Default to Solana
                buyerWalletAddress,
                sellerWalletAddress,
                status: 'pending'
            }
        });

        await order.save();

        res.status(200).json({
            success: true,
            paymentId: order._id,
            message: 'Payment initiated successfully'
        });
    } catch (error) {
        next(error);
    }
});

router.post('/complete-crypto-payment', unifiedAuth, async (req, res, next) => {
    try {
        const { paymentId, transactionHash } = req.body;

        if (!transactionHash) {
            throw new CustomException('Transaction hash is required', 400);
        }

        const order = await Order.findById(paymentId);
        if (!order) {
            throw new CustomException('Payment not found', 404);
        }

        if (order.paymentStatus === 'completed') {
            throw new CustomException('Payment already completed', 400);
        }

        // Update order with transaction details
        order.paymentDetails.transactionHash = transactionHash;
        order.paymentDetails.status = 'completed';
        order.paymentDetails.completedAt = new Date();
        order.paymentStatus = 'completed';
        order.status = 'in_progress';

        await order.save();

        res.status(200).json({
            success: true,
            message: 'Payment completed successfully'
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router; 