const { Review, Gig } = require('../models');
const { CustomException } = require('../utils');

const createReview = async(request, response) => {
    const { gigID, star, description } = request.body;

    try {
        if(request.isSeller) {
            throw CustomException("Sellers can't create reviews!", 403);
        }
        const review = new Review({
            userID: request.userID,
            gigID,
            star,
            description
        });
        await Gig.findByIdAndUpdate(gigID, { $inc: { totalStars: star, starNumber: 1 } });
        await review.save();

        return response.status(201).send({
            error: false,
            review
        })
    }
    catch({message, status = 500}) {
        return response.status(status).send({
            error: false,
            message
        })
    }
}

const getReviews = async (request, response) => {
    const { gigID } = request.params;
    
    try {
        if (!gigID) {
            return response.status(400).send({
                error: true,
                message: 'Gig ID is required'
            });
        }
        
        const reviews = await Review.find({ gigID }).populate('userID', 'username image email country');
        
        // Return the reviews in a consistent format
        return response.status(200).send({
            error: false,
            reviews
        });
    }
    catch(error) {
        console.error('Error fetching reviews:', error);
        return response.status(500).send({
            error: true,
            message: error.message || 'Error fetching reviews'
        });
    }
}

const deleteReview = async (request, response) => {
    const { _id } = request.params;

    try {
        // Find the review first to get its details
        const review = await Review.findById(_id);
        
        if (!review) {
            throw CustomException('Review not found', 404);
        }

        // Check if the user is authorized to delete this review
        if (review.userID.toString() !== request.userID) {
            throw CustomException('You can only delete your own reviews', 403);
        }

        // Update the gig's total stars and star number
        await Gig.findByIdAndUpdate(review.gigID, {
            $inc: {
                totalStars: -review.star,
                starNumber: -1
            }
        });

        // Delete the review
        await Review.findByIdAndDelete(_id);

        return response.send({
            error: false,
            message: 'Review deleted successfully'
        });
    } catch ({ message, status = 500 }) {
        return response.status(status).send({
            error: true,
            message
        });
    }
};

const updateHelpful = async (request, response) => {
    const { reviewID } = request.params;
    const { isHelpful } = request.body;
    const userID = request.userID;

    try {
        const review = await Review.findById(reviewID);
        if (!review) {
            throw CustomException('Review not found', 404);
        }

        // Initialize helpful object if it doesn't exist
        if (!review.helpful) {
            review.helpful = {
                likes: 0,
                dislikes: 0,
                votes: []
            };
        }

        // Check if user has already voted
        const existingVote = review.helpful.votes.find(vote => vote.userID.toString() === userID);

        if (existingVote) {
            // If voting the same way, do nothing
            if (existingVote.isHelpful === isHelpful) {
                return response.status(400).send({
                    error: true,
                    message: 'You have already voted this way'
                });
            }

            // Remove old vote
            review.helpful[existingVote.isHelpful ? 'likes' : 'dislikes']--;
            existingVote.isHelpful = isHelpful;
        } else {
            // Add new vote
            review.helpful.votes.push({
                userID,
                isHelpful
            });
        }

        // Update counts
        review.helpful[isHelpful ? 'likes' : 'dislikes']++;

        await review.save();

        return response.send({
            success: true,
            helpful: {
                likes: review.helpful.likes,
                dislikes: review.helpful.dislikes,
                userVote: isHelpful
            }
        });
    } catch (error) {
        return response.status(error.status || 500).send({
            error: true,
            message: error.message || 'Something went wrong!'
        });
    }
};

module.exports = {
    createReview,
    getReviews,
    deleteReview,
    updateHelpful
}