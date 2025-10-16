const express = require('express');
const { authLogin, authLogout, authRegister, authStatus } = require('../controllers/auth.controller');
const { authenticate, upload } = require('../middlewares');

const app = express.Router();

// Register
app.post('/register', upload.single('profileImage'), authRegister);

// Login
app.post('/login', authLogin);

// Logout
app.post('/logout', authLogout);

// Check auth status
app.get('/status', authenticate, authStatus);

module.exports = app;