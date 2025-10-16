import React, { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import WalletButton from '../WalletButton/WalletButton';
import { axiosFetch } from '../../utils';
import toast from 'react-hot-toast';
import { useRecoilValue } from 'recoil';
import { userState } from '../../atoms';
import './WalletManager.scss';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

const WalletManager = ({ user, onUpdate }) => {
    const { connected, publicKey } = useWallet();
    const [isLoading, setIsLoading] = useState(false);
    const currentUser = useRecoilValue(userState);
    const queryClient = useQueryClient();
    
    // Ensure this component is only used for the current user's profile
    const isOwnProfile = currentUser && currentUser._id === user._id;
    
    if (!isOwnProfile) {
        return (
            <div className="wallet-manager">
                <h3>Wallet Addresses</h3>
                <div className="wallet-list">
                    {user.walletAddresses?.map((wallet) => (
                        <div key={wallet.address} className="wallet-item">
                            <div className="wallet-info">
                                <span className="address">{wallet.address}</span>
                                <span className="network">{wallet.network}</span>
                                {wallet.isDefault && <span className="default-badge">Default</span>}
                            </div>
                        </div>
                    ))}
                </div>
                <p className="read-only-message">You can only manage wallet addresses on your own profile.</p>
            </div>
        );
    }

    const addWalletMutation = useMutation({
        mutationFn: async (walletAddress) => {
            const response = await axiosFetch.post("/users/wallet", { walletAddress });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["profile", user._id]);
            if (onUpdate) onUpdate();
        },
    });

    const removeWalletMutation = useMutation({
        mutationFn: async (walletAddress) => {
            const response = await axiosFetch.delete(`/users/wallet/${walletAddress}`);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["profile", user._id]);
            if (onUpdate) onUpdate();
        },
    });

    const setDefaultWalletMutation = useMutation({
        mutationFn: async (walletAddress) => {
            const response = await axiosFetch.put(`/users/wallet/${walletAddress}/default`);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["profile", user._id]);
            if (onUpdate) onUpdate();
        },
    });

    const handleAddWallet = async () => {
        if (!connected || !publicKey) {
            toast.error('Please connect your wallet first');
            return;
        }

        try {
            await addWalletMutation.mutateAsync(publicKey.toString());
        } catch (error) {
            console.error("Error adding wallet:", error);
            toast.error("Failed to add wallet. Please try again.");
        }
    };

    const handleRemoveWallet = async (walletAddress) => {
        if (window.confirm("Are you sure you want to remove this wallet?")) {
            try {
                await removeWalletMutation.mutateAsync(walletAddress);
            } catch (error) {
                console.error("Error removing wallet:", error);
                toast.error("Failed to remove wallet. Please try again.");
            }
        }
    };

    const handleSetDefaultWallet = async (walletAddress) => {
        try {
            await setDefaultWalletMutation.mutateAsync(walletAddress);
        } catch (error) {
            console.error("Error setting default wallet:", error);
            toast.error("Failed to set default wallet. Please try again.");
        }
    };

    return (
        <div className="wallet-manager">
            <h3>Wallet Addresses</h3>
            <div className="wallet-actions">
                <WalletMultiButton />
                {connected && publicKey && (
                    <button
                        className="add-wallet-btn"
                        onClick={handleAddWallet}
                        disabled={addWalletMutation.isLoading}
                    >
                        {addWalletMutation.isLoading ? "Adding..." : "Add Current Wallet"}
                    </button>
                )}
            </div>
            <div className="wallet-list">
                {user.walletAddresses?.map((wallet) => (
                    <div key={wallet.address} className="wallet-item">
                        <div className="wallet-info">
                            <span className="address">{wallet.address}</span>
                            <span className="network">{wallet.network}</span>
                            {wallet.isDefault && <span className="default-badge">Default</span>}
                        </div>
                        <div className="wallet-actions">
                            {!wallet.isDefault && (
                                <button
                                    className="set-default-btn"
                                    onClick={() => handleSetDefaultWallet(wallet.address)}
                                    disabled={setDefaultWalletMutation.isLoading}
                                >
                                    Set as Default
                                </button>
                            )}
                            <button
                                className="remove-wallet-btn"
                                onClick={() => handleRemoveWallet(wallet.address)}
                                disabled={removeWalletMutation.isLoading}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WalletManager; 