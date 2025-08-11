'use client';

import { useState, useEffect } from 'react';
import { useWallet } from '../contexts/WalletContext';
import { transferTokens, mintTokens, burnTokens, pauseContract, unpauseContract, addAuthorizedMinter, removeAuthorizedMinter } from '../utils/contractCalls';
import { NETWORK_CONFIG, TX_CONFIG } from '../config/constants';

export default function TokenManagement() {
  const { 
    isConnected, 
    userAddress, 
    connectWallet, 
    disconnectWallet, 
    getTokenBalance, 
    getTokenInfo,
    getMaxSupply,
    getIsPaused,
    getIsAuthorizedMinter
  } = useWallet();

  const [transferAmount, setTransferAmount] = useState('');
  const [transferTo, setTransferTo] = useState('');
  const [mintAmount, setMintAmount] = useState('');
  const [mintTo, setMintTo] = useState('');
  const [burnAmount, setBurnAmount] = useState('');
  const [tokenInfo, setTokenInfo] = useState({
    name: "Bootcamp Token V3",
    symbol: "BTCV3",
    decimals: 6,
    totalSupply: "0"
  });
  const [userBalance, setUserBalance] = useState("0");
  const [loading, setLoading] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [maxSupply, setMaxSupply] = useState("0");
  const [newMinterAddress, setNewMinterAddress] = useState('');

  // Load token data when wallet connects
  useEffect(() => {
    const loadTokenData = async () => {
      if (isConnected && userAddress) {
        setLoading(true);
        try {
          // Load token information
          const info = await getTokenInfo();
          setTokenInfo(info);

          // Load user balance
          const balance = await getTokenBalance(userAddress);
          setUserBalance(balance);

          // Load enhanced V3 data
          const maxSupplyData = await getMaxSupply();
          setMaxSupply(maxSupplyData);

          const pausedStatus = await getIsPaused();
          setIsPaused(pausedStatus);

          // Check if user is contract owner
          setIsOwner(userAddress === NETWORK_CONFIG.CONTRACT_OWNER);
        } catch (error) {
          console.error('Error loading token data:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    loadTokenData();
  }, [isConnected, userAddress, getTokenBalance, getTokenInfo, getMaxSupply, getIsPaused]);

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAddress) return;
    
    setLoading(true);
    try {
      await transferTokens({
        amount: transferAmount,
        recipient: transferTo,
        senderAddress: userAddress,
      });
      setTransferAmount('');
      setTransferTo('');
      
      // Refresh balance after transaction
      setTimeout(async () => {
        const balance = await getTokenBalance(userAddress);
        setUserBalance(balance);
      }, TX_CONFIG.REFRESH_DELAY);
    } catch (error) {
      console.error('Transfer failed:', error);
      alert('Transfer failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAddress) return;
    
    setLoading(true);
    try {
      await mintTokens({
        amount: mintAmount,
        recipient: mintTo,
        senderAddress: userAddress,
      });
      setMintAmount('');
      setMintTo('');
      
      // Refresh data after transaction
      setTimeout(async () => {
        const info = await getTokenInfo();
        setTokenInfo(info);
        const balance = await getTokenBalance(userAddress);
        setUserBalance(balance);
      }, TX_CONFIG.REFRESH_DELAY);
    } catch (error) {
      console.error('Mint failed:', error);
      alert('Mint failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBurn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAddress) return;
    
    setLoading(true);
    try {
      await burnTokens({
        amount: burnAmount,
        senderAddress: userAddress,
      });
      setBurnAmount('');
      
      // Refresh data after transaction
      setTimeout(async () => {
        const info = await getTokenInfo();
        setTokenInfo(info);
        const balance = await getTokenBalance(userAddress);
        setUserBalance(balance);
      }, TX_CONFIG.REFRESH_DELAY);
    } catch (error) {
      console.error('Burn failed:', error);
      alert('Burn failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePauseContract = async () => {
    if (!isOwner) return;
    
    setLoading(true);
    try {
      await pauseContract();
      
      // Refresh pause status after transaction
      setTimeout(async () => {
        const pausedStatus = await getIsPaused();
        setIsPaused(pausedStatus);
      }, TX_CONFIG.REFRESH_DELAY);
    } catch (error) {
      console.error('Pause failed:', error);
      alert('Pause failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUnpauseContract = async () => {
    if (!isOwner) return;
    
    setLoading(true);
    try {
      await unpauseContract();
      
      // Refresh pause status after transaction
      setTimeout(async () => {
        const pausedStatus = await getIsPaused();
        setIsPaused(pausedStatus);
      }, TX_CONFIG.REFRESH_DELAY);
    } catch (error) {
      console.error('Unpause failed:', error);
      alert('Unpause failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMinter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOwner || !newMinterAddress) return;
    
    setLoading(true);
    try {
      await addAuthorizedMinter({ minterAddress: newMinterAddress });
      setNewMinterAddress('');
      alert('Minter added successfully!');
    } catch (error) {
      console.error('Add minter failed:', error);
      alert('Add minter failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveMinter = async (minterAddress: string) => {
    if (!isOwner) return;
    
    setLoading(true);
    try {
      await removeAuthorizedMinter({ minterAddress });
      alert('Minter removed successfully!');
    } catch (error) {
      console.error('Remove minter failed:', error);
      alert('Remove minter failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Bootcamp Token V3 Management</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Manage your BTCV3 tokens - enhanced features with pause, multi-minter, and advanced controls
          </p>
          {isPaused && (
            <div className="mt-4 bg-red-100 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded p-3 inline-block">
              <p className="text-red-800 dark:text-red-200 font-semibold">
                ⚠️ Contract is currently PAUSED
              </p>
            </div>
          )}
        </header>

        {/* Wallet Connection */}
        <div className="mb-8 text-center">
          {!isConnected ? (
            <button
              onClick={connectWallet}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              {loading ? 'Connecting...' : 'Connect Stacks Wallet'}
            </button>
          ) : (
            <div className="bg-green-100 dark:bg-green-900 border border-green-200 dark:border-green-700 rounded-lg p-4 inline-block">
              <div className="flex items-center justify-center gap-4">
                <p className="text-green-800 dark:text-green-200">
                  Connected: <span className="font-mono text-sm">{userAddress}</span>
                </p>
                <button
                  onClick={disconnectWallet}
                  className="text-red-600 hover:text-red-700 text-sm underline"
                >
                  Disconnect
                </button>
              </div>
            </div>
          )}
        </div>

        {isConnected && (
          <>
            {/* Token Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                <h3 className="text-lg font-semibold mb-2">Token Name</h3>
                <p className="text-2xl font-bold text-blue-600">{tokenInfo.name}</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                <h3 className="text-lg font-semibold mb-2">Symbol</h3>
                <p className="text-2xl font-bold text-blue-600">{tokenInfo.symbol}</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                <h3 className="text-lg font-semibold mb-2">Total Supply</h3>
                <p className="text-2xl font-bold text-green-600">{tokenInfo.totalSupply}</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                <h3 className="text-lg font-semibold mb-2">Max Supply</h3>
                <p className="text-2xl font-bold text-orange-600">{maxSupply}</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                <h3 className="text-lg font-semibold mb-2">Your Balance</h3>
                <p className="text-2xl font-bold text-purple-600">
                  {loading ? 'Loading...' : userBalance}
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                <h3 className="text-lg font-semibold mb-2">Status</h3>
                <p className={`text-2xl font-bold ${isPaused ? 'text-red-600' : 'text-green-600'}`}>
                  {isPaused ? 'PAUSED' : 'ACTIVE'}
                </p>
              </div>
            </div>

            {/* Action Forms */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Transfer Form */}
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                <h2 className="text-xl font-semibold mb-4">Transfer Tokens</h2>
                <form onSubmit={handleTransfer} className="space-y-4">
                  <div>
                    <label htmlFor="transferAmount" className="block text-sm font-medium mb-2">
                      Amount
                    </label>
                    <input
                      type="number"
                      id="transferAmount"
                      value={transferAmount}
                      onChange={(e) => setTransferAmount(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700"
                      placeholder="Enter amount"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="transferTo" className="block text-sm font-medium mb-2">
                      Recipient Address
                    </label>
                    <input
                      type="text"
                      id="transferTo"
                      value={transferTo}
                      onChange={(e) => setTransferTo(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700"
                      placeholder="ST1ABC..."
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-md transition-colors"
                  >
                    {loading ? 'Processing...' : 'Transfer'}
                  </button>
                </form>
              </div>

              {/* Mint Form (Owner Only) */}
              {isOwner && (
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                  <h2 className="text-xl font-semibold mb-4">Mint Tokens</h2>
                  <div className="bg-yellow-100 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded p-3 mb-4">
                    <p className="text-yellow-800 dark:text-yellow-200 text-sm">
                      ⚠️ Owner only function
                    </p>
                  </div>
                  <form onSubmit={handleMint} className="space-y-4">
                    <div>
                      <label htmlFor="mintAmount" className="block text-sm font-medium mb-2">
                        Amount
                      </label>
                      <input
                        type="number"
                        id="mintAmount"
                        value={mintAmount}
                        onChange={(e) => setMintAmount(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700"
                        placeholder="Enter amount"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="mintTo" className="block text-sm font-medium mb-2">
                        Recipient Address
                      </label>
                      <input
                        type="text"
                        id="mintTo"
                        value={mintTo}
                        onChange={(e) => setMintTo(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700"
                        placeholder="ST1ABC..."
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-md transition-colors"
                    >
                      {loading ? 'Processing...' : 'Mint'}
                    </button>
                  </form>
                </div>
              )}

              {/* Burn Form */}
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                <h2 className="text-xl font-semibold mb-4">Burn Tokens</h2>
                <div className="bg-red-100 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded p-3 mb-4">
                  <p className="text-red-800 dark:text-red-200 text-sm">
                    ⚠️ This action is irreversible
                  </p>
                </div>
                <form onSubmit={handleBurn} className="space-y-4">
                  <div>
                    <label htmlFor="burnAmount" className="block text-sm font-medium mb-2">
                      Amount
                    </label>
                    <input
                      type="number"
                      id="burnAmount"
                      value={burnAmount}
                      onChange={(e) => setBurnAmount(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:bg-gray-700"
                      placeholder="Enter amount"
                      max={userBalance}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-md transition-colors"
                  >
                    {loading ? 'Processing...' : 'Burn'}
                  </button>
                </form>
              </div>
            </div>

            {/* Enhanced V3 Admin Controls */}
            {isOwner && (
              <div className="mt-8 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 rounded-lg p-6">
                <h2 className="text-2xl font-semibold mb-6 text-center">🔧 Enhanced V3 Admin Controls</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Pause/Unpause Controls */}
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                    <h3 className="text-lg font-semibold mb-4">Contract Pause Control</h3>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium">Current Status:</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        isPaused 
                          ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' 
                          : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      }`}>
                        {isPaused ? 'PAUSED' : 'ACTIVE'}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {!isPaused ? (
                        <button
                          onClick={handlePauseContract}
                          disabled={loading}
                          className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-md transition-colors"
                        >
                          {loading ? 'Processing...' : '⏸️ Pause Contract'}
                        </button>
                      ) : (
                        <button
                          onClick={handleUnpauseContract}
                          disabled={loading}
                          className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-md transition-colors"
                        >
                          {loading ? 'Processing...' : '▶️ Unpause Contract'}
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                      Pausing prevents all token operations (transfer, mint, burn)
                    </p>
                  </div>

                  {/* Authorized Minter Management */}
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                    <h3 className="text-lg font-semibold mb-4">Authorized Minter Management</h3>
                    <form onSubmit={handleAddMinter} className="space-y-4">
                      <div>
                        <label htmlFor="newMinterAddress" className="block text-sm font-medium mb-2">
                          Add New Minter
                        </label>
                        <input
                          type="text"
                          id="newMinterAddress"
                          value={newMinterAddress}
                          onChange={(e) => setNewMinterAddress(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700"
                          placeholder="ST1ABC..."
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={loading || !newMinterAddress}
                        className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-md transition-colors"
                      >
                        {loading ? 'Processing...' : '➕ Add Authorized Minter'}
                      </button>
                    </form>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                      Authorized minters can create new tokens alongside the owner
                    </p>
                  </div>
                </div>

                {/* Supply Information */}
                <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                  <h3 className="text-lg font-semibold mb-4">Supply Management</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Current Supply</p>
                      <p className="text-2xl font-bold text-green-600">{tokenInfo.totalSupply}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Maximum Supply</p>
                      <p className="text-2xl font-bold text-orange-600">{maxSupply}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Remaining</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {(parseInt(maxSupply) - parseInt(tokenInfo.totalSupply)).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${Math.min((parseInt(tokenInfo.totalSupply) / parseInt(maxSupply)) * 100, 100)}%` 
                        }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 text-center">
                      {((parseInt(tokenInfo.totalSupply) / parseInt(maxSupply)) * 100).toFixed(2)}% of max supply minted
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Contract Information */}
            <div className="mt-12 bg-gray-100 dark:bg-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Bootcamp Token V3 Contract Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium">Contract:</span> {NETWORK_CONFIG.CONTRACT_NAME}
                </div>
                <div>
                  <span className="font-medium">Address:</span> {NETWORK_CONFIG.CONTRACT_ADDRESS}
                </div>
                <div>
                  <span className="font-medium">Network:</span> {NETWORK_CONFIG.NETWORK}
                </div>
                <div>
                  <span className="font-medium">Decimals:</span> {tokenInfo.decimals}
                </div>
                <div>
                  <span className="font-medium">Token URI:</span>{' '}
                  <a 
                    href="https://stacksbootcamp.dev/btcv3.json"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    View Metadata
                  </a>
                </div>
                <div>
                  <span className="font-medium">Features:</span> Enhanced V3 with pause, multi-minter, supply cap
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
