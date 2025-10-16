const { User } = require('../models');
const { CustomException } = require('../utils');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { JWT_SECRET, NODE_ENV } = process.env;
const saltRounds = 10;

const authRegister = async (request, response) => {
    const { username, email, phone, password, description, isSeller } = request.body;
    
    try {
        const hash = bcrypt.hashSync(password, saltRounds);
        
        let image = null;
        if (request.file) {
            // Convert backslashes to forward slashes and ensure the path starts with /uploads
            const normalizedPath = request.file.path.replace(/\\/g, '/');
            image = normalizedPath.startsWith('uploads/') ? `/${normalizedPath}` : `/uploads/${normalizedPath}`;
        }
        
        const user = new User({
            username,
            email,
            password: hash,
            image,
            country: "India", // You might want to make this dynamic
            description,
            isSeller: isSeller === "true",
            phone
        });
        
        await user.save();

        return response.status(201).send({
            error: false,
            message: 'New user created!'
        });
    }
    catch(error) {
        console.log(error);
        if(error.message.includes('E11000')) {
            return response.status(400).send({
                error: true,
                message: 'Choose a unique username!'
            });
        }

        return response.status(500).send({
            error: true,
            message: 'Something went wrong!'
        });
    }
}

const authLogin = async (request, response) => {
    const { username, password } = request.body;
    
    try {
        const user = await User.findOne({ username });
        if (!user) {
            throw CustomException('Invalid credentials!', 401);
        }

        const match = bcrypt.compareSync(password, user.password);
        if (!match) {
            throw CustomException('Invalid credentials!', 401);
        }

        const token = jwt.sign({ _id: user._id }, JWT_SECRET, { expiresIn: '7d' });

        // Set the cookie with secure settings
        response.cookie('accessToken', token, {
            httpOnly: true,
            secure: NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        return response.status(200).send({
            error: false,
            message: 'Login successful!',
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
                image: user.image,
                isSeller: user.isSeller
            }
        });
    }
    catch({ message, status = 500 }) {
        return response.status(status).send({
            error: true,
            message
        });
    }
}

const authLogout = async (request, response) => {
    try {
        response.clearCookie('accessToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax'
        });

        return response.status(200).send({
            error: false,
            message: 'Logged out successfully!'
        });
    }
    catch({ message, status = 500 }) {
        return response.status(status).send({
            error: true,
            message
        });
    }
}

const authStatus = async (request, response) => {
    try {
        const user = await User.findById(request.userID).select('-password');
        if (!user) {
            throw CustomException('User not found!', 404);
        }

        return response.status(200).send({
            error: false,
            isAuthenticated: true,
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
                image: user.image,
                isSeller: user.isSeller
            }
        });
    }
    catch({ message, status = 500 }) {
        return response.status(status).send({
            error: true,
            message,
            isAuthenticated: false
        });
    }
}

module.exports = {
    authLogin,
    authLogout,
    authRegister,
    authStatus
};
