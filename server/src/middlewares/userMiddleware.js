const jwt = require('jsonwebtoken');
const { CustomException } = require('../utils');
const { authLogout } = require('../controllers/auth.controller');
const { User } = require('../models');

const userMiddleware = async (request, response, next) => {
    const token = request.cookies.accessToken;
    
    try {
        if(!token) {
            return response.status(401).send({
                error: true,
                message: 'Authentication required',
                requiresAuth: true
            });
        }
        
        const verification = jwt.verify(token, process.env.JWT_SECRET);
        if(!verification) {
            throw CustomException('Invalid token', 401);
        }

        const user = await User.findById(verification._id);
        if (!user) {
            throw CustomException('User not found', 404);
        }
        
        request.userID = user._id;
        request.isSeller = user.isSeller || false;
        
        return next();
    }
    catch(error) {
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return response.status(401).send({
                error: true,
                message: 'Session expired. Please login again',
                requiresAuth: true
            });
        }
        
        return response.status(error.status || 500).send({
            error: true,
            message: error.message || 'Internal server error'
        });
    }
}

module.exports = userMiddleware;