import React, { createContext, useContext, useMemo } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { SolflareWalletAdapter } from '@solana/wallet-adapter-wallets';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { SOLANA_NETWORK, SOLANA_RPC_URL } from '../config/solana.config';
import '@solana/wallet-adapter-react-ui/styles.css';

// Create context outside of component
const SolanaWalletContext = createContext({});

// Define adapters outside component to prevent recreation
const walletAdapters = [new SolflareWalletAdapter()];

export const useSolanaWallet = () => {
    const context = useContext(SolanaWalletContext);
    if (!context) {
        throw new Error('useSolanaWallet must be used within a SolanaWalletProvider');
    }
    return context;
};

// Create a simple wrapper component that ensures hooks execution consistency
const WalletProviderWrapper = ({ children, wallets, endpoint }) => {
    return (
        <ConnectionProvider endpoint={endpoint}>
            <WalletProvider wallets={wallets} autoConnect>
                <WalletModalProvider>
                    {children}
                </WalletModalProvider>
            </WalletProvider>
        </ConnectionProvider>
    );
};

export const SolanaWalletProvider = ({ children }) => {
    // All hooks called unconditionally
    const network = useMemo(() => WalletAdapterNetwork.Devnet, []);
    const value = useMemo(() => ({}), []);
    
    // Render with all hooks called before any conditional rendering
    return (
        <SolanaWalletContext.Provider value={value}>
            <WalletProviderWrapper 
                wallets={walletAdapters} 
                endpoint={SOLANA_RPC_URL}
            >
                {children}
            </WalletProviderWrapper>
        </SolanaWalletContext.Provider>
    );
}; 