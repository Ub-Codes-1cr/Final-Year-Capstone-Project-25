const jwt = require('jsonwebtoken');
const { CustomException } = require('../utils/errorHandler');
const User = require('../models/user.model');

/**
 * Unified authentication middleware that properly handles both middleware formats
 */
const unifiedAuth = async (req, res, next) => {
    try {
        // Get token from cookies (consistent with your auth system)
        const token = req.cookies.accessToken;
        
        if (!token) {
            return res.status(401).json({ 
                error: true,
                message: 'You are not authenticated',
                requiresAuth: true 
            });
        }

        try {
            // Verify the token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Find the user
            const user = await User.findById(decoded._id).select('-password');
            
            if (!user) {
                return res.status(404).json({ 
                    error: true,
                    message: 'User not found',
                    requiresAuth: true 
                });
            }
            
            // Add user to request object - support both formats used in the codebase
            req.user = user;
            req.userID = user._id;
            req.isSeller = user.isSeller || false;
            
            next();
        } catch (error) {
            // Handle JWT specific errors
            if (error.name === 'JsonWebTokenError') {
                return res.status(401).json({ 
                    error: true,
                    message: 'Invalid token',
                    requiresAuth: true 
                });
            }
            if (error.name === 'TokenExpiredError') {
                return res.status(401).json({ 
                    error: true,
                    message: 'Token expired',
                    requiresAuth: true 
                });
            }
            throw error;
        }
    } catch (error) {
        next(error);
    }
};

module.exports = unifiedAuth; 