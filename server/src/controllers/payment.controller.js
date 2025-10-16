const Order = require("../models/order.model");
const Gig = require("../models/gig.model");
const User = require("../models/user.model");

// Initiate a crypto payment
exports.initiateCryptoPayment = async (req, res, next) => {
  try {
    const { gigId, amount, buyerWalletAddress, sellerWalletAddress, network } = req.body;
    const userId = req.user._id;

    // Validate required fields
    if (!gigId || !amount || !buyerWalletAddress || !sellerWalletAddress || !network) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check if gig exists
    const gig = await Gig.findById(gigId);
    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }

    // Create a new order
    const order = new Order({
      gigId,
      buyerId: userId,
      sellerId: gig.userID,
      amount,
      paymentStatus: "pending",
      paymentMethod: "crypto",
      paymentDetails: {
        network,
        buyerWalletAddress,
        sellerWalletAddress,
        transactionHash: null,
        status: "pending"
      }
    });

    await order.save();

    res.status(200).json({
      message: "Payment initiated successfully",
      orderId: order._id
    });
  } catch (error) {
    next(error);
  }
};

// Complete a crypto payment
exports.completeCryptoPayment = async (req, res, next) => {
  try {
    const { orderId, transactionHash, status } = req.body;
    const userId = req.user._id;

    // Validate required fields
    if (!orderId || !transactionHash || !status) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Find and update the order
    const order = await Order.findOne({
      _id: orderId,
      buyerId: userId,
      paymentStatus: "pending"
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found or already processed" });
    }

    // Update order with transaction details
    order.paymentStatus = status === "completed" ? "completed" : "failed";
    order.paymentDetails.transactionHash = transactionHash;
    order.paymentDetails.status = status;
    order.completedAt = status === "completed" ? new Date() : null;

    await order.save();

    // If payment is completed, update seller's earnings
    if (status === "completed") {
      await User.findByIdAndUpdate(order.sellerId, {
        $inc: { totalEarnings: order.amount }
      });
    }

    res.status(200).json({
      message: "Payment completed successfully",
      order
    });
  } catch (error) {
    next(error);
  }
}; 