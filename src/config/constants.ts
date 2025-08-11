// Configuration constants for the Token Management System

// Network configuration
export const NETWORK_CONFIG = {
  // Use testnet for development, mainnet for production
  NETWORK: 'testnet' as 'testnet' | 'mainnet',
  
  // Contract details - BOOTCAMP TOKEN V3 CONTRACT
  CONTRACT_ADDRESS: 'ST3M6R2V839TT2JKDXWT8W8869VFZB3G9WS529TVA', // Your deployed contract address
  CONTRACT_NAME: 'bootcamp-token-v3', // Updated to new enhanced contract
  
  // Contract owner address - should match the deployer address
  CONTRACT_OWNER: 'ST3M6R2V839TT2JKDXWT8W8869VFZB3G9WS529TVA', // Your wallet address
};

// App configuration
export const APP_CONFIG = {
  name: 'Bootcamp Token V3 Management',
  description: 'Manage your BTCV3 tokens - enhanced features with pause, multi-minter, and more',
  icon: '/favicon.ico',
};

// Transaction settings
export const TX_CONFIG = {
  // Time to wait before refreshing data after transaction (in milliseconds)
  REFRESH_DELAY: 5000,
  
  // Default gas settings (can be adjusted)
  DEFAULT_GAS_LIMIT: 10000,
};
