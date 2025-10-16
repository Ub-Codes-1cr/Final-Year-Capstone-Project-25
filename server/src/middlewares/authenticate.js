const jwt = require('jsonwebtoken');
const { CustomException } = require("../utils");

const authenticate = (request, response, next) => {
    const { accessToken } = request.cookies;

    try {
        if (!accessToken) {
            return response.status(401).send({
                error: true,
                message: 'Authentication required',
                requiresAuth: true
            });
        }

        try {
            const verification = jwt.verify(accessToken, process.env.JWT_SECRET);
            request.userID = verification._id;
            return next();
        } catch (jwtError) {
            // Handle specific JWT errors
            let errorMessage = 'Authentication failed';
            let statusCode = 401;
            
            if (jwtError.name === 'JsonWebTokenError') {
                if (jwtError.message === 'jwt malformed') {
                    errorMessage = 'Invalid authentication token format';
                } else {
                    errorMessage = 'Invalid authentication token';
                }
            } else if (jwtError.name === 'TokenExpiredError') {
                errorMessage = 'Authentication token expired';
            }
            
            // Clear the invalid cookie
            response.clearCookie('accessToken', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax'
            });
            
            return response.status(statusCode).send({
                error: true,
                message: errorMessage,
                requiresAuth: true
            });
        }
    }
    catch(error) {
        return response.status(500).send({
            error: true,
            message: 'Authentication system error',
            requiresAuth: true
        });
    }
}

module.exports = authenticate;