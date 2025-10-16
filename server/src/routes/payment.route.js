const express = require("express");
const { verifyToken } = require("../middleware/auth.middleware");
const { initiateCryptoPayment, completeCryptoPayment } = require("../controllers/payment.controller");

const router = express.Router();

// Crypto payment routes
router.post("/initiate-crypto-payment", verifyToken, initiateCryptoPayment);
router.post("/complete-crypto-payment", verifyToken, completeCryptoPayment);

module.exports = router; 