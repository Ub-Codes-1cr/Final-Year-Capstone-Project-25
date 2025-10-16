const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    gigID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Gig',
        required: true,
    },
    image: {
        type: String,
        required: false,
    },
    title: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    sellerID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    buyerID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    isCompleted: {
        type: Boolean,
        default: false,
    },
    status: {
        type: String,
        enum: ['pending', 'in_progress', 'completed', 'cancelled'],
        default: 'pending'
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'completed', 'failed'],
        default: 'pending'
    },
    paymentMethod: {
        type: String,
        enum: ['crypto', 'card'],
        required: true
    },
    paymentDetails: {
        network: String,
        buyerWalletAddress: String,
        sellerWalletAddress: String,
        transactionHash: String,
        status: {
            type: String,
            enum: ['pending', 'completed', 'failed'],
            default: 'pending'
        },
        completedAt: {
            type: Date,
            default: null
        }
    }
}, {
    timestamps: true,
    versionKey: false
});

module.exports = mongoose.model('Order', orderSchema);