const express = require('express');
const { createReview, getReviews, updateHelpful, deleteReview } = require('../controllers/review.controller');
const { userMiddleware, authenticate } = require('../middlewares');

const app = express.Router();

// Create
app.post('/', userMiddleware, createReview);

// Get reviews for a gig
app.get('/gig/:gigID', getReviews);

// Delete review
app.delete('/:_id', userMiddleware, deleteReview);

// Update helpful votes for a review
app.post('/:reviewID/helpful', authenticate, updateHelpful);

module.exports = app;