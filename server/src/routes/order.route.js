const express = require('express');
const { userMiddleware } = require('../middlewares');
const { getOrders, createOrder, updateOrderStatus, cancelOrder } = require('../controllers/order.controller');
const app = express.Router();

// Get all orders
app.get('/', userMiddleware, getOrders);

// Create new order
app.post('/:gigId', userMiddleware, createOrder);

// Update order status
app.patch('/:orderId', userMiddleware, updateOrderStatus);

// Cancel order
app.post('/:orderId/cancel', userMiddleware, cancelOrder);

module.exports = app;