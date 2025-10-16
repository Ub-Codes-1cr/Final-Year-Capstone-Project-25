const { Conversation } = require('../models');
const { CustomException } = require('../utils');
const mongoose = require('mongoose');

const createConversation = async (request, response) => {
    const { to, from } = request.body;

    try {
        // First check if a conversation already exists
        const existingConversation = await Conversation.findOne({
            $or: [
                { sellerID: to, buyerID: from },
                { sellerID: from, buyerID: to }
            ]
        });

        // If conversation exists, return it
        if (existingConversation) {
            return response.status(200).send(existingConversation);
        }

        // Create new conversation
        const conversation = new Conversation({
            sellerID: request.isSeller ? request.userID : to,
            buyerID: request.isSeller ? from : request.userID,
            readBySeller: request.isSeller,
            readByBuyer: !request.isSeller
        });

        await conversation.save();
        return response.status(201).send(conversation);
    }
    catch ({message, status = 500}) {
        return response.status(status).send({
            error: true,
            message
        })
    }
}

const getConversations = async (request, response) => {
    try {
        const conversations = await Conversation.find(
            request.isSeller 
                ? { sellerID: request.userID } 
                : { buyerID: request.userID }
        )
        .populate(request.isSeller ? 'buyerID' : 'sellerID', 'username image email')
        .sort({ updatedAt: -1 });
        
        return response.send(conversations);
    }
    catch ({ message, status = 500 }) {
        return response.status(status).send({
            error: true,
            message
        })
    }
}

const getSingleConversation = async (request, response) => {
    const { sellerID, buyerID } = request.params;
    try {
        // Check for conversation in both directions
        const conversation = await Conversation.findOne({
            $or: [
                { sellerID, buyerID },
                { sellerID: buyerID, buyerID: sellerID }
            ]
        }).populate('sellerID buyerID', 'username image email');
        
        if (!conversation) {
            throw CustomException('No such conversation found!', 404);
        }
        return response.send(conversation);
    }
    catch ({ message, status = 500 }) {
        return response.status(status).send({
            error: true,
            message
        })
    }
}

const updateConversation = async (request, response) => {
    const { conversationID } = request.params;

    try {
        if (!conversationID) {
            throw CustomException('Conversation ID is required', 400);
        }

        // Find the conversation by conversationID
        const conversation = await Conversation.findOne({ 
            conversationID: conversationID.toString()
        });
        
        if (!conversation) {
            throw CustomException('Conversation not found', 404);
        }

        // Convert IDs to strings for comparison
        const userIDStr = request.userID.toString();
        const sellerIDStr = conversation.sellerID.toString();
        const buyerIDStr = conversation.buyerID.toString();

        // Verify user is part of the conversation
        if (!request.isSeller && buyerIDStr !== userIDStr) {
            throw CustomException('Not authorized to update this conversation', 403);
        }
        if (request.isSeller && sellerIDStr !== userIDStr) {
            throw CustomException('Not authorized to update this conversation', 403);
        }

        // Update only the relevant read status based on user role
        const updateData = request.isSeller 
            ? { readBySeller: true }
            : { readByBuyer: true };

        // Update the conversation
        const updatedConversation = await Conversation.findOneAndUpdate(
            { conversationID: conversationID.toString() },
            { $set: updateData },
            { 
                new: true,
                runValidators: true
            }
        ).populate('sellerID buyerID', 'username image email');

        if (!updatedConversation) {
            throw CustomException('Failed to update conversation', 500);
        }

        return response.send(updatedConversation);
    }
    catch (error) {
        const status = error.status || 500;
        const message = error.message || 'Error updating conversation';
        return response.status(status).send({
            error: true,
            message
        });
    }
}

module.exports = {
    createConversation,
    getConversations,
    getSingleConversation,
    updateConversation
}