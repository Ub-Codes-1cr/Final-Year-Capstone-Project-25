import { clusterApiUrl } from '@solana/web3.js';

export const SOLANA_NETWORK = 'devnet';
export const SOLANA_RPC_URL = clusterApiUrl(SOLANA_NETWORK);

// Your application's wallet address (you'll need to replace this with your actual wallet address)
export const MERCHANT_WALLET_ADDRESS = 'YOUR_MERCHANT_WALLET_ADDRESS';

// Supported tokens
export const SUPPORTED_TOKENS = {
    SOL: {
        symbol: 'SOL',
        name: 'Solana',
        decimals: 9,
    },
    USDC: {
        symbol: 'USDC',
        name: 'USD Coin',
        decimals: 6,
        // Devnet USDC mint address
        mintAddress: '4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU',
    }
};

// Transaction settings
export const TRANSACTION_SETTINGS = {
    // Maximum time to wait for transaction confirmation (in milliseconds)
    CONFIRMATION_TIMEOUT: 60000,
    // Number of confirmations required
    REQUIRED_CONFIRMATIONS: 1,
};

// Price feed settings (you'll need to implement this)
export const PRICE_FEED = {
    // Update interval in milliseconds
    UPDATE_INTERVAL: 30000,
    // Default fallback price (in USD)
    DEFAULT_PRICE: 100,
}; 