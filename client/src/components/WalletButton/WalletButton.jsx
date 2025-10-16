import React from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import './WalletButton.scss';

const WalletButton = ({ className = '' }) => {
    const { connected, wallet } = useWallet();

    return (
        <div className={`wallet-button ${className}`}>
            <WalletMultiButton />
            {connected && wallet && (
                <div className="wallet-info">
                    <span className="wallet-name">{wallet.adapter.name}</span>
                </div>
            )}
        </div>
    );
};

export default WalletButton; 