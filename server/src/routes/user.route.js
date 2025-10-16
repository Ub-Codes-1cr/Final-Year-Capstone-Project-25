const express = require('express');
const mongoose = require('mongoose');
const { userMiddleware, profileUpload, gigUpload } = require('../middlewares');
const { deleteUser, getPortfolios, getUserStats, getUserProfile, updateProfile } = require('../controllers/user.controller');
const { verifyToken } = require('../middleware/auth.middleware');
const User = require('../models/user.model');

const app = express.Router();

// Middleware to validate ObjectId
const validateObjectId = (req, res, next) => {
    const { _id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(_id)) {
        return res.status(400).json({
            error: true,
            message: 'Invalid user ID format'
        });
    }
    next();
};

// Error handling middleware
const errorHandler = (err, req, res, next) => {
    res.status(500).json({
        error: true,
        message: err.message
    });
};

// Get all portfolios
app.get('/portfolios', getPortfolios);

// Get user stats - no auth required
app.get('/:_id/stats', validateObjectId, async (req, res, next) => {
    try {
        await getUserStats(req, res, next);
    } catch (error) {
        next(error);
    }
});

// Get user profile - no auth required
app.get('/:_id', validateObjectId, async (req, res, next) => {
    try {
        await getUserProfile(req, res, next);
    } catch (error) {
        next(error);
    }
});

// Update user profile
app.put('/update-profile', userMiddleware, profileUpload.single('profileImage'), updateProfile);

// Upload profile image
app.post('/upload-profile', profileUpload.single('profileImage'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const normalizedPath = req.file.path.replace(/\\/g, '/');
        const imagePath = normalizedPath.startsWith('uploads/') ? `/${normalizedPath}` : `/uploads/${normalizedPath}`;

        res.json({ url: imagePath });
    } catch (error) {
        res.status(500).json({ message: 'Failed to upload image' });
    }
});

// Upload gig image
app.post('/upload-image', gigUpload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const normalizedPath = req.file.path.replace(/\\/g, '/');
        const imagePath = normalizedPath.startsWith('uploads/') ? `/${normalizedPath}` : `/uploads/${normalizedPath}`;

        res.json({ url: imagePath });
    } catch (error) {
        res.status(500).json({ message: 'Failed to upload image' });
    }
});

// Delete user
app.delete('/:_id', userMiddleware, validateObjectId, deleteUser);

// Add wallet address
app.post('/wallet', verifyToken, async (req, res) => {
    try {
        const { walletAddress } = req.body;
        const user = await User.findById(req.user.id);

        // Check if wallet already exists
        const existingWallet = user.walletAddresses.find(w => w.address === walletAddress);
        if (existingWallet) {
            return res.status(400).json({ message: 'Wallet address already exists' });
        }

        // If this is the first wallet, make it default
        const isDefault = user.walletAddresses.length === 0;

        user.walletAddresses.push({
            address: walletAddress,
            network: 'solana', // Default to Solana network
            isDefault
        });

        await user.save();
        
        // Return the updated user object
        const updatedUser = await User.findById(req.user.id).select('-password');
        res.status(200).json(updatedUser);
    } catch (error) {
        console.error('Error adding wallet:', error);
        res.status(500).json({ message: error.message });
    }
});

// Remove wallet address
app.delete('/wallet/:address', verifyToken, async (req, res) => {
    try {
        const { address } = req.params;
        const user = await User.findById(req.user.id);

        // Find the wallet to be removed
        const walletToRemove = user.walletAddresses.find(w => w.address === address);
        if (!walletToRemove) {
            return res.status(404).json({ message: 'Wallet address not found' });
        }

        // Remove the wallet
        user.walletAddresses = user.walletAddresses.filter(w => w.address !== address);

        // If we removed the default wallet and there are other wallets, make the first one default
        if (walletToRemove.isDefault && user.walletAddresses.length > 0) {
            user.walletAddresses[0].isDefault = true;
        }

        await user.save();
        
        // Return the updated user object
        const updatedUser = await User.findById(req.user.id).select('-password');
        res.status(200).json(updatedUser);
    } catch (error) {
        console.error('Error removing wallet:', error);
        res.status(500).json({ message: error.message });
    }
});

// Set default wallet
app.put('/wallet/:address/default', verifyToken, async (req, res) => {
    try {
        const { address } = req.params;
        const user = await User.findById(req.user.id);

        // Check if the wallet exists
        const walletExists = user.walletAddresses.some(w => w.address === address);
        if (!walletExists) {
            return res.status(404).json({ message: 'Wallet address not found' });
        }

        // Update default status for all wallets
        user.walletAddresses = user.walletAddresses.map(wallet => ({
            ...wallet,
            isDefault: wallet.address === address
        }));

        await user.save();
        
        // Return the updated user object
        const updatedUser = await User.findById(req.user.id).select('-password');
        res.status(200).json(updatedUser);
    } catch (error) {
        console.error('Error setting default wallet:', error);
        res.status(500).json({ message: error.message });
    }
});

// Add error handling middleware
app.use(errorHandler);

module.exports = app;