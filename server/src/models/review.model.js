const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    gigID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Gig',
        required: true
    },
    userID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    star: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    description: {
        type: String,
        required: true
    },
    helpful: {
        likes: {
            type: Number,
            default: 0
        },
        dislikes: {
            type: Number,
            default: 0
        },
        votes: [{
            userID: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
                required: true
            },
            isHelpful: {
                type: Boolean,
                required: true
            }
        }]
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Review', reviewSchema);