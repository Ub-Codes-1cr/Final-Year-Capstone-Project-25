import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useWallet } from '@solana/wallet-adapter-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { axiosFetch } from '../../utils';
import './CryptoCheckout.scss';
import { PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL, Connection, clusterApiUrl } from '@solana/web3.js';

// Initialize Solana connection
const connection = new Connection(clusterApiUrl('devnet'), 'confirmed');

// Create transaction function
const createTransaction = async ({ fromPubkey, toPubkey, amount }) => {
    try {
        const transaction = new Transaction().add(
            SystemProgram.transfer({
                fromPubkey,
                toPubkey,
                lamports: amount * LAMPORTS_PER_SOL
            })
        );

        const { blockhash } = await connection.getRecentBlockhash();
        transaction.recentBlockhash = blockhash;
        transaction.feePayer = fromPubkey;

        const signed = await window.solana.signTransaction(transaction);
        const signature = await connection.sendRawTransaction(signed.serialize());
        await connection.confirmTransaction(signature);

        return { signature };
    } catch (error) {
        console.error('Transaction error:', error);
        throw new Error('Failed to create transaction');
    }
};

const CryptoCheckout = () => {
    const { gigId } = useParams();
    const navigate = useNavigate();
    const { publicKey, connected, connect, connecting } = useWallet();
    const [isProcessing, setIsProcessing] = useState(false);
    const [showWalletModal, setShowWalletModal] = useState(false);
    const [selectedWallet, setSelectedWallet] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Hardcoded seller wallet for testing
    const sellerWallet = {
        address: "BEUnKc4qbBwdPQH3a6VBhQyJZLLnjw3sdocF57fRvRNX",
        network: "solana",
        isDefault: true
    };

    // Check authentication on mount
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await axiosFetch.get('/auth/status');
                if (response.data && response.data.user) {
                    setIsAuthenticated(true);
                } else {
                    toast.error('Please log in to make a payment');
                    navigate('/login');
                }
            } catch (error) {
                if (error.response?.status === 401) {
                    toast.error('Please log in to make a payment');
                    navigate('/login');
                }
            }
        };
        checkAuth();
    }, [navigate]);

    // Fetch gig details
    const { data: gigData, isLoading: isGigLoading } = useQuery({
        queryKey: ['gig', gigId],
        queryFn: async () => {
            try {
                const response = await axiosFetch.get(`/gigs/single/${gigId}`);
                return response.data;
            } catch (error) {
                if (error.response?.status === 401) {
                    toast.error('Please log in to view gig details');
                    navigate('/login');
                }
                throw error;
            }
        },
        enabled: !!gigId && isAuthenticated
    });

    // Handle wallet connection
    const handleWalletConnect = async () => {
        try {
            if (!connected && !connecting) {
                await connect();
                toast.success('Wallet connected successfully');
            }
        } catch (error) {
            console.error('Wallet connection error:', error);
            toast.error('Failed to connect wallet');
        }
    };

    // Handle payment
    const handlePayment = async () => {
        try {
            if (!isAuthenticated) {
                toast.error('Please log in to make a payment');
                return;
            }

            if (!connected) {
                await handleWalletConnect();
                return;
            }

            setIsProcessing(true);

            // Initiate payment
            const paymentResponse = await axiosFetch.post('/payments/initiate-crypto-payment', {
                gigId,
                buyerWalletAddress: selectedWallet?.address || publicKey.toString(),
                sellerWalletAddress: sellerWallet.address
            });

            if (paymentResponse.data.success) {
                const { paymentId } = paymentResponse.data;
                
                // Create transaction
                const transaction = await createTransaction({
                    fromPubkey: publicKey,
                    toPubkey: new PublicKey(sellerWallet.address),
                    amount: gigData.price
                });

                // Complete payment
                const completeResponse = await axiosFetch.post('/payments/complete-crypto-payment', {
                    paymentId,
                    transactionHash: transaction.signature
                });

                if (completeResponse.data.success) {
                    toast.success('Payment completed successfully!');
                    navigate('/payment-success', {
                        state: {
                            paymentDetails: {
                                transactionHash: transaction.signature,
                                amount: gigData.price,
                                date: new Date().toISOString(),
                                gigTitle: gigData.title,
                                sellerName: gigData.userID?.username || 'Unknown Seller'
                            }
                        }
                    });
                }
            }
        } catch (error) {
            console.error('Payment error:', error);
            if (error.response?.status === 401) {
                toast.error('Session expired. Please log in again.');
                // Don't log out immediately, let the user decide
            } else {
                toast.error(error.response?.data?.message || 'Payment failed. Please try again.');
            }
        } finally {
            setIsProcessing(false);
        }
    };

    if (!isAuthenticated) {
        return null;
    }

    if (isGigLoading) {
        return <div className="loading">Loading...</div>;
    }

    if (!gigData) {
        return <div className="error">Gig not found</div>;
    }

    return (
        <div className="crypto-checkout">
            <ToastContainer position="top-right" autoClose={3000} />
            <div className="checkout-container">
                <h1>Complete Your Purchase</h1>
                
                <div className="gig-details">
                    <img src={gigData.cover} alt={gigData.title} />
                    <div className="gig-info">
                        <h2>{gigData.title}</h2>
                        <p className="price">${gigData.price}</p>
                    </div>
                </div>

                <div className="payment-section">
                    <div className="wallet-info">
                        <h3>Your Wallet (Buyer)</h3>
                        {connected ? (
                            <div className="wallet-details">
                                <div className="wallet-header">
                                    <p>Address: {selectedWallet?.address || publicKey.toString()}</p>
                                    <button 
                                        onClick={() => setShowWalletModal(true)}
                                        className="change-wallet-button"
                                    >
                                        Change Wallet
                                    </button>
                                </div>
                                <p>Network: Solana</p>
                                <span className="status-badge connected">Connected</span>
                            </div>
                        ) : (
                            <div className="wallet-connect">
                                <p className="not-connected">Please connect your wallet to proceed</p>
                                <button 
                                    onClick={handleWalletConnect}
                                    className="connect-wallet-button"
                                    disabled={connecting}
                                >
                                    {connecting ? 'Connecting...' : 'Connect Wallet'}
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="seller-wallet">
                        <h3>Seller's Wallet</h3>
                        <div className="wallet-details">
                            <div className="wallet-item">
                                <div className="wallet-info">
                                    <span className="address">{sellerWallet.address}</span>
                                    <span className="network">{sellerWallet.network}</span>
                                    <span className="default-badge">Default</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button 
                        className={`pay-button ${isProcessing ? 'disabled' : ''}`}
                        onClick={handlePayment}
                        disabled={isProcessing}
                    >
                        {isProcessing ? 'Processing Payment...' : 'Pay with Crypto'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CryptoCheckout; 