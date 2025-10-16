const { Gig } = require('../models');
const { CustomException } = require('../utils');

const createGig = async (request, response) => {
    try {
        if (!request.isSeller) {
            throw CustomException('Only sellers can create new Gigs!', 403);
        }

        // Validate wallet information
        const { walletAddress, walletNetwork } = request.body;
        
        if (!walletAddress) {
            throw CustomException('Wallet address is required for creating a gig!', 400);
        }
        
        if (!walletNetwork) {
            request.body.walletNetwork = 'Solana'; // Default to Solana if not specified
        }

        const gig = new Gig({
            userID: request.userID,
            ...request.body
        });
        
        await gig.save();
        
        return response.status(201).send({
            error: false,
            message: 'Gig created successfully!',
            gig
        });
    }
    catch ({ message, status = 500 }) {
        return response.status(status).send({
            error: true,
            message
        });
    }
};

const deleteGig = async (request, response) => {
    const { _id } = request.params;

    try {
        const gig = await Gig.findOne({ _id });
        if (!gig) {
            throw CustomException('Gig not found!', 404);
        }

        // Convert both IDs to strings for comparison
        const gigUserId = gig.userID.toString();
        const requestUserId = request.userID.toString();

        if (requestUserId === gigUserId) {
            await Gig.deleteOne({ _id });
            return response.send({
                error: false,
                message: 'Gig has been successfully deleted!'
            });
        }

        throw CustomException('You cannot delete other users gigs!', 403);
    }
    catch ({ message, status = 500 }) {
        console.error('Delete gig error:', message);
        return response.status(status).send({
            error: true,
            message
        });
    }
}

const getGig = async (request, response) => {
    const { _id } = request.params;

    try {
        const gig = await Gig.findOne({ _id }).populate('userID', 'username country image createdAt email description');
        if (!gig) {
            throw CustomException('Gig not found!', 404);
        }

        return response.send(gig);
    }
    catch ({ message, status = 500 }) {
        return response.status(status).send({
            error: true,
            message
        })
    }
}

const getGigs = async (request, response) => {
    const { category, search, max, min, userID, sort } = request.query;
    try {
        const filters = {
            ...(userID && { userID }),
            ...(category && { category: { $regex: category, $options: 'i' } }),
            ...(search && { title: { $regex: search, $options: 'i' } }),
            ...((min || max) && {
                price: {
                    ...(max && { $lte: max }),
                    ...(min && { $gte: min }),
                },
            })
        }

        const gigs = await Gig.find(filters).sort({ [sort]: -1 }).populate('userID', 'username cover email description isSeller _id image');
        return response.send(gigs);
    }
    catch ({ message, status = 500 }) {
        return response.status(status).send({
            error: true,
            message
        })
    }
}

module.exports = {
    createGig,
    deleteGig,
    getGig,
    getGigs
}