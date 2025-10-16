const { User } = require('../models');
const { CustomException } = require('../utils');
const { Review, Gig } = require('../models');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const deleteUser = async (request, response) => {
    const { _id } = request.params;

    try {
        const user = await User.findOne({ _id });

        if(request.userID === user._id.toString()) {
            await User.deleteOne({ _id });
            return response.send({
                error: false,
                message: 'Account successfully deleted!'
            });
        }

        throw CustomException('Invalid request!. Cannot delete other user accounts.', 403);
    }
    catch({message, status = 500}) {
        return response.status(status).send({
            error: true,
            message
        })
    }
}

const getPortfolios = async (request, response) => {
    const { sort = "createdAt_desc" } = request.query;
    
    try {
        const query = { isSeller: true };
        let sortQuery = {};

        switch (sort) {
            case "createdAt_desc":
                sortQuery = { createdAt: -1 };
                break;
            case "createdAt_asc":
                sortQuery = { createdAt: 1 };
                break;
            case "rating":
                // We'll handle rating sorting after fetching users
                break;
            case "projects_desc":
                // We'll handle projects count sorting after fetching users
                break;
            case "experience_desc":
                // Default to newest if experience is not available
                sortQuery = { createdAt: -1 };
                break;
            default:
                sortQuery = { createdAt: -1 };
        }

        const users = await User.find(query)
            .select('-password')
            .sort(sortQuery);

        if (sort === "rating" || sort === "projects_desc") {
            // Get user stats for sorting
            const usersWithStats = await Promise.all(
                users.map(async (user) => {
                    const stats = await calculateUserStats(user._id);
                    return {
                        ...user.toObject(),
                        stats
                    };
                })
            );

            // Sort based on stats
            usersWithStats.sort((a, b) => {
                if (sort === "rating") {
                    return (b.stats.avgRating || 0) - (a.stats.avgRating || 0);
                } else {
                    return (b.stats.totalProjects || 0) - (a.stats.totalProjects || 0);
                }
            });

            return response.send(usersWithStats);
        }

        return response.send(users);
    } catch (error) {
        console.error('Error in getPortfolios:', error);
        return response.status(500).send({
            error: true,
            message: error.message
        });
    }
};

const calculateUserStats = async (userId) => {
    try {
        // Get user's gigs
        const userGigs = await Gig.find({ userID: userId });
        const gigIds = userGigs.map(gig => gig._id);

        // Get reviews for all user's gigs
        const reviews = await Review.find({ gigID: { $in: gigIds } });

        // Calculate average rating
        const totalRating = reviews.reduce((sum, review) => sum + review.star, 0);
        const avgRating = reviews.length > 0 ? totalRating / reviews.length : 0;

        return {
            totalProjects: userGigs.length,
            avgRating,
            totalReviews: reviews.length
        };
    } catch (error) {
        console.error("Error getting user stats:", error);
        return {
            totalProjects: 0,
            avgRating: 0,
            totalReviews: 0
        };
    }
};

const getUserStats = async (request, response) => {
    const { _id } = request.params;
    
    try {
        const stats = await calculateUserStats(_id);
        return response.send(stats);
    } catch ({ message, status = 500 }) {
        return response.status(status).send({
            error: true,
            message
        });
    }
};

const getUserProfile = async (request, response) => {
    const { _id } = request.params;
    
    try {
        // Validate if the ID is a valid MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(_id)) {
            return response.status(400).send({
                error: true,
                message: 'Invalid user ID format'
            });
        }

        // Convert string ID to ObjectId
        const objectId = new mongoose.Types.ObjectId(_id);
        const user = await User.findById(objectId)
            .select('-password')
            .lean(); // Use lean() for better performance
        
        if (!user) {
            return response.status(404).send({
                error: true,
                message: 'User not found'
            });
        }

        // Ensure walletAddresses is always an array
        if (!user.walletAddresses) {
            user.walletAddresses = [];
        }

        return response.send(user);
    } catch (error) {
        console.error('Error in getUserProfile:', error);
        return response.status(500).send({
            error: true,
            message: 'Internal server error',
            details: error.message
        });
    }
};

const updateProfile = async (request, response) => {
    const userID = request.userID;
    const updateData = request.body;

    try {
        // If password is being updated, hash it
        if (updateData.newPassword) {
            if (!updateData.currentPassword) {
                throw CustomException('Current password is required to set a new password', 400);
            }

            const user = await User.findById(userID);
            const isPasswordValid = await bcrypt.compare(updateData.currentPassword, user.password);
            
            if (!isPasswordValid) {
                throw CustomException('Current password is incorrect', 400);
            }

            updateData.password = await bcrypt.hash(updateData.newPassword, 10);
            delete updateData.currentPassword;
            delete updateData.newPassword;
            delete updateData.confirmPassword;
        }

        // Handle profile image if uploaded
        if (request.file) {
            // Convert backslashes to forward slashes and ensure the path starts with /uploads
            const normalizedPath = request.file.path.replace(/\\/g, '/');
            updateData.image = normalizedPath.startsWith('uploads/') ? `/${normalizedPath}` : `/uploads/${normalizedPath}`;
        }

        // Update user profile
        const updatedUser = await User.findByIdAndUpdate(
            userID,
            { $set: updateData },
            { new: true, select: '-password' }
        );

        if (!updatedUser) {
            throw CustomException('User not found', 404);
        }

        return response.send({
            error: false,
            message: 'Profile updated successfully',
            user: updatedUser
        });
    } catch ({ message, status = 500 }) {
        return response.status(status).send({
            error: true,
            message
        });
    }
};

module.exports = {
    deleteUser,
    getPortfolios,
    getUserStats,
    getUserProfile,
    updateProfile
};