const express = require('express');
const router = express.Router();
const authRoute = require('./auth.route');
const gigRoute = require('./gig.route');
const orderRoute = require('./order.route');
const messageRoute = require('./message.route');
const paymentRoute = require('./payments.route');
const reviewRoute = require('./review.route');

router.use('/auth', authRoute);
router.use('/gigs', gigRoute);
router.use('/orders', orderRoute);
router.use('/messages', messageRoute);
router.use('/payments', paymentRoute);
router.use('/reviews', reviewRoute);

module.exports = router;