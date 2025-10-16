const { Order, Gig } = require('../models');
const { CustomException } = require('../utils');

const getOrders = async (request, response) => {
    try {
        const orders = await Order.find({ 
            $or: [{ sellerID: request.userID }, { buyerID: request.userID }] 
        }).populate(request.isSeller ? 'buyerID' : 'sellerID', 'username email image country');
        return response.send(orders);
    }
    catch ({ message, status = 500 }) {
        return response.status(status).send({
            error: true,
            message
        });
    }
}

const createOrder = async (request, response) => {
    const { gigId } = request.params;

    try {
        const gig = await Gig.findById(gigId);
        if (!gig) {
            throw CustomException('Gig not found', 404);
        }

        const order = new Order({
            gigID: gig._id,
            image: gig.cover,
            title: gig.title,
            buyerID: request.userID,
            sellerID: gig.userID,
            price: gig.price,
            status: 'pending',
            paymentStatus: 'pending'
        });

        await order.save();
        return response.status(201).send({
            error: false,
            message: 'Order created successfully',
            order
        });
    }
    catch({message, status = 500}) {
        return response.status(status).send({
            error: true,
            message
        });
    }
}

const updateOrderStatus = async (request, response) => {
    const { orderId } = request.params;
    const { status, paymentStatus } = request.body;

    try {
        const order = await Order.findById(orderId);
        if (!order) {
            throw CustomException('Order not found', 404);
        }

        // Verify user is either buyer or seller
        if (order.buyerID.toString() !== request.userID && order.sellerID.toString() !== request.userID) {
            throw CustomException('Unauthorized to update this order', 403);
        }

        const updateData = {};
        if (status) updateData.status = status;
        if (paymentStatus) updateData.paymentStatus = paymentStatus;

        const updatedOrder = await Order.findByIdAndUpdate(
            orderId,
            { $set: updateData },
            { new: true }
        );

        return response.send({
            error: false,
            message: 'Order updated successfully',
            order: updatedOrder
        });
    }
    catch({message, status = 500}) {
        return response.status(status).send({
            error: true,
            message
        });
    }
}

const cancelOrder = async (request, response) => {
    const { orderId } = request.params;

    try {
        const order = await Order.findById(orderId);
        if (!order) {
            throw CustomException('Order not found', 404);
        }

        // Only allow cancellation if order is pending
        if (order.status !== 'pending') {
            throw CustomException('Cannot cancel order that is not pending', 400);
        }

        // Verify user is either buyer or seller
        if (order.buyerID.toString() !== request.userID && order.sellerID.toString() !== request.userID) {
            throw CustomException('Unauthorized to cancel this order', 403);
        }

        const updatedOrder = await Order.findByIdAndUpdate(
            orderId,
            { 
                $set: {
                    status: 'cancelled',
                    paymentStatus: 'refunded'
                }
            },
            { new: true }
        );

        return response.send({
            error: false,
            message: 'Order cancelled successfully',
            order: updatedOrder
        });
    }
    catch({message, status = 500}) {
        return response.status(status).send({
            error: true,
            message
        });
    }
}

module.exports = {
    getOrders,
    createOrder,
    updateOrderStatus,
    cancelOrder
};