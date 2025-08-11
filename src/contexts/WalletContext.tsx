'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppConfig, UserSession, showConnect, disconnect } from '@stacks/connect';
import { STACKS_MAINNET, STACKS_TESTNET } from '@stacks/network';
import { 
  fetchCallReadOnlyFunction, 
  cvToValue,
  standardPrincipalCV
} from '@stacks/transactions';
import { NETWORK_CONFIG, APP_CONFIG } from '../config/constants';

// App configuration
const appConfig = new AppConfig(['store_write', 'publish_data']);
const userSession = new UserSession({ appConfig });

// Network configuration
const network = NETWORK_CONFIG.NETWORK === 'mainnet' ? STACKS_MAINNET : STACKS_TESTNET;

interface WalletContextType {
  isConnected: boolean;
  userAddress: string | null;
  userSession: UserSession;
  connectWallet: () => void;
  disconnectWallet: () => void;
  getTokenBalance: (address: string) => Promise<string>;
  getTokenInfo: () => Promise<{
    name: string;
    symbol: string;
    decimals: number;
    totalSupply: string;
  }>;
  getMaxSupply: () => Promise<string>;
  getIsPaused: () => Promise<boolean>;
  getIsAuthorizedMinter: (address: string) => Promise<boolean>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

interface WalletProviderProps {
  children: ReactNode;
}

export function WalletProvider({ children }: WalletProviderProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [userAddress, setUserAddress] = useState<string | null>(null);

  useEffect(() => {
    // Check if user is already signed in
    if (userSession.isSignInPending()) {
      userSession.handlePendingSignIn().then((userData) => {
        setIsConnected(true);
        setUserAddress(NETWORK_CONFIG.NETWORK === 'mainnet' 
          ? userData.profile.stxAddress.mainnet 
          : userData.profile.stxAddress.testnet
        );
      });
    } else if (userSession.isUserSignedIn()) {
      const userData = userSession.loadUserData();
      setIsConnected(true);
      setUserAddress(NETWORK_CONFIG.NETWORK === 'mainnet' 
        ? userData.profile.stxAddress.mainnet 
        : userData.profile.stxAddress.testnet
      );
    }
  }, []);

  const connectWallet = () => {
    showConnect({
      appDetails: {
        name: APP_CONFIG.name,
        icon: window.location.origin + APP_CONFIG.icon,
      },
      redirectTo: '/',
      onFinish: () => {
        const userData = userSession.loadUserData();
        setIsConnected(true);
        setUserAddress(NETWORK_CONFIG.NETWORK === 'mainnet' 
          ? userData.profile.stxAddress.mainnet 
          : userData.profile.stxAddress.testnet
        );
      },
      userSession,
    });
  };

  const disconnectWallet = () => {
    disconnect();
    setIsConnected(false);
    setUserAddress(null);
  };

  const getTokenBalance = async (address: string): Promise<string> => {
    try {
      const result = await fetchCallReadOnlyFunction({
        contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
        contractName: NETWORK_CONFIG.CONTRACT_NAME,
        functionName: 'get-balance',
        functionArgs: [standardPrincipalCV(address)],
        network,
        senderAddress: address,
      });
      
      const value = cvToValue(result);
      return value.value.toString();
    } catch (error) {
      console.error('Error fetching balance:', error);
      return '0';
    }
  };

  const getTokenInfo = async () => {
    try {
      const [nameResult, symbolResult, decimalsResult, totalSupplyResult] = await Promise.all([
        fetchCallReadOnlyFunction({
          contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
          contractName: NETWORK_CONFIG.CONTRACT_NAME,
          functionName: 'get-name',
          functionArgs: [],
          network,
          senderAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
        }),
        fetchCallReadOnlyFunction({
          contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
          contractName: NETWORK_CONFIG.CONTRACT_NAME,
          functionName: 'get-symbol',
          functionArgs: [],
          network,
          senderAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
        }),
        fetchCallReadOnlyFunction({
          contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
          contractName: NETWORK_CONFIG.CONTRACT_NAME,
          functionName: 'get-decimals',
          functionArgs: [],
          network,
          senderAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
        }),
        fetchCallReadOnlyFunction({
          contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
          contractName: NETWORK_CONFIG.CONTRACT_NAME,
          functionName: 'get-total-supply',
          functionArgs: [],
          network,
          senderAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
        }),
      ]);

      const name = cvToValue(nameResult).value;
      const symbol = cvToValue(symbolResult).value;
      const decimals = cvToValue(decimalsResult).value;
      const totalSupply = cvToValue(totalSupplyResult).value.toString();

      return { name, symbol, decimals, totalSupply };
    } catch (error) {
      console.error('Error fetching token info:', error);
      // Return default values if contract call fails
      return {
        name: 'Bootcamp Token V3',
        symbol: 'BTCV3',
        decimals: 6,
        totalSupply: '0'
      };
    }
  };

  const getMaxSupply = async (): Promise<string> => {
    try {
      const result = await fetchCallReadOnlyFunction({
        contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
        contractName: NETWORK_CONFIG.CONTRACT_NAME,
        functionName: 'get-max-supply',
        functionArgs: [],
        network,
        senderAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
      });
      
      const value = cvToValue(result);
      return value.value.toString();
    } catch (error) {
      console.error('Error fetching max supply:', error);
      return '1000000000000'; // Default max supply
    }
  };

  const getIsPaused = async (): Promise<boolean> => {
    try {
      const result = await fetchCallReadOnlyFunction({
        contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
        contractName: NETWORK_CONFIG.CONTRACT_NAME,
        functionName: 'is-paused',
        functionArgs: [],
        network,
        senderAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
      });
      
      const value = cvToValue(result);
      return value.value;
    } catch (error) {
      console.error('Error fetching pause status:', error);
      return false;
    }
  };

  const getIsAuthorizedMinter = async (address: string): Promise<boolean> => {
    try {
      const result = await fetchCallReadOnlyFunction({
        contractAddress: NETWORK_CONFIG.CONTRACT_ADDRESS,
        contractName: NETWORK_CONFIG.CONTRACT_NAME,
        functionName: 'is-authorized-minter',
        functionArgs: [standardPrincipalCV(address)],
        network,
        senderAddress: address,
      });
      
      const value = cvToValue(result);
      return value.value;
    } catch (error) {
      console.error('Error fetching minter status:', error);
      return false;
    }
  };

  const value: WalletContextType = {
    isConnected,
    userAddress,
    userSession,
    connectWallet,
    disconnectWallet,
    getTokenBalance,
    getTokenInfo,
    getMaxSupply,
    getIsPaused,
    getIsAuthorizedMinter,
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}
