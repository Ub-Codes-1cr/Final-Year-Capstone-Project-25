import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaExternalLinkAlt } from 'react-icons/fa';
import './PaymentSuccess.scss';

const PaymentSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const paymentDetails = location.state?.paymentDetails;

    if (!paymentDetails) {
        return (
            <div className="payment-success">
                <div className="error-message">
                    <h2>No Payment Details Found</h2>
                    <p>Please return to the orders page to view your payment details.</p>
                    <button onClick={() => navigate('/orders')}>Go to Orders</button>
                </div>
            </div>
        );
    }

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString();
    };

    return (
        <div className="payment-success">
            <div className="success-container">
                <div className="success-header">
                    <FaCheckCircle className="success-icon" />
                    <h1>Payment Successful!</h1>
                </div>

                <div className="payment-details">
                    <h2>Payment Details</h2>
                    <div className="detail-item">
                        <span className="label">Transaction Hash:</span>
                        <span className="value">
                            <a 
                                href={`https://explorer.solana.com/tx/${paymentDetails.transactionHash}?cluster=devnet`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {paymentDetails.transactionHash}
                                <FaExternalLinkAlt className="external-link-icon" />
                            </a>
                        </span>
                    </div>
                    <div className="detail-item">
                        <span className="label">Amount:</span>
                        <span className="value">{paymentDetails.amount} SOL</span>
                    </div>
                    <div className="detail-item">
                        <span className="label">Date:</span>
                        <span className="value">{formatDate(paymentDetails.date)}</span>
                    </div>
                    <div className="detail-item">
                        <span className="label">Gig Title:</span>
                        <span className="value">{paymentDetails.gigTitle}</span>
                    </div>
                    <div className="detail-item">
                        <span className="label">Seller:</span>
                        <span className="value">{paymentDetails.sellerName}</span>
                    </div>
                </div>

                <div className="actions">
                    <button 
                        className="view-order-btn"
                        onClick={() => navigate('/orders')}
                    >
                        View Order
                    </button>
                    <button 
                        className="back-home-btn"
                        onClick={() => navigate('/')}
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess; 