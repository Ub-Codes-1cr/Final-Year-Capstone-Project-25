const jwt = require('jsonwebtoken');
const { CustomException } = require('../utils/errorHandler');
const User = require('../models/user.model');

exports.userMiddleware = async (req, res, next) => {
    try {
        // Get token from Authorization header or cookies
        const authHeader = req.headers.authorization;
        const token = authHeader && authHeader.startsWith('Bearer ') 
            ? authHeader.split(' ')[1] 
            : req.cookies.accessToken;
        
        if (!token) {
            throw new CustomException('You are not authenticated', 401);
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await User.findById(decoded._id).select('-password');
            
            if (!user) {
                throw new CustomException('User not found', 404);
            }

            req.user = user;
            next();
        } catch (error) {
            if (error.name === 'JsonWebTokenError') {
                throw new CustomException('Invalid token', 401);
            }
            if (error.name === 'TokenExpiredError') {
                throw new CustomException('Token expired', 401);
            }
            throw error;
        }
    } catch (error) {
        next(error);
    }
};

exports.verifyToken = async (req, res, next) => {
    try {
        // Get token from Authorization header or cookies
        const authHeader = req.headers.authorization;
        const token = authHeader && authHeader.startsWith('Bearer ') 
            ? authHeader.split(' ')[1] 
            : req.cookies.accessToken;
        
        if (!token) {
            throw new CustomException('You are not authenticated', 401);
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await User.findById(decoded._id).select('-password');
            
            if (!user) {
                throw new CustomException('User not found', 404);
            }

            req.user = user;
            next();
        } catch (error) {
            if (error.name === 'JsonWebTokenError') {
                throw new CustomException('Invalid token', 401);
            }
            if (error.name === 'TokenExpiredError') {
                throw new CustomException('Token expired', 401);
            }
            throw error;
        }
    } catch (error) {
        next(error);
    }
}; 