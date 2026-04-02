import React, { useState, useEffect } from 'react';
import { 
  Wallet, 
  Link, 
  Unlink, 
  AlertCircle, 
  CheckCircle, 
  Loader,
  Copy,
  ExternalLink
} from 'lucide-react';
import web3Service from '../../services/blockchain/web3Service';

const BlockchainConnector = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState('0');
  const [network, setNetwork] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if already connected on component mount
    checkConnection();

    // Listen for account changes
    web3Service.onAccountChange((newAccount) => {
      if (newAccount) {
        setAccount(newAccount);
        updateAccountInfo();
      } else {
        handleDisconnect();
      }
    });

    // Listen for network changes
    web3Service.onNetworkChange((newChainId) => {
      setChainId(newChainId);
      if (isConnected) {
        updateAccountInfo();
      }
    });
  }, [isConnected]);

  const checkConnection = async () => {
    if (web3Service.isWalletConnected()) {
      try {
        const info = await web3Service.getAccountInfo();
        setAccount(info.account);
        setBalance(info.balance);
        setNetwork(info.network);
        setChainId(info.chainId);
        setIsConnected(true);
      } catch (error) {
        console.error('Connection check failed:', error);
      }
    }
  };

  const updateAccountInfo = async () => {
    try {
      const info = await web3Service.getAccountInfo();
      setBalance(info.balance);
      setNetwork(info.network);
      setChainId(info.chainId);
    } catch (error) {
      console.error('Failed to update account info:', error);
    }
  };

  const handleConnect = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      const result = await web3Service.connectWallet();
      
      setAccount(result.account);
      setBalance(result.balance);
      setNetwork(result.network);
      setChainId(result.chainId);
      setIsConnected(true);
      
      console.log('✅ Blockchain connected successfully');
    } catch (error) {
      setError(error.message);
      console.error('❌ Connection failed:', error.message);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    web3Service.disconnectWallet();
    setAccount(null);
    setBalance('0');
    setNetwork(null);
    setChainId(null);
    setIsConnected(false);
    setError(null);
    console.log('🔌 Blockchain disconnected');
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // Could add a toast notification here
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  const getNetworkColor = (chainId) => {
    switch (chainId) {
      case 1: return 'text-blue-600 bg-blue-100'; // Mainnet
      case 1337: return 'text-emerald-600 bg-emerald-100'; // Ganache
      case 11155111: return 'text-yellow-600 bg-yellow-100'; // Sepolia
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
          <Wallet className="h-6 w-6 text-blue-600 dark:text-blue-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
            Blockchain Wallet Connection
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Connect your MetaMask wallet to access blockchain features
          </p>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900 border border-red-200 rounded-lg">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <p className="text-red-800 dark:text-red-200 font-medium">Connection Error</p>
          </div>
          <p className="text-red-600 dark:text-red-300 text-sm mt-1">{error}</p>
          {error.includes('MetaMask') && (
            <a 
              href="https://metamask.io/download/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-2 text-red-600 hover:text-red-700 text-sm font-medium"
            >
              Install MetaMask <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      )}

      {/* Connection Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Connection Panel */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
              Connection Status
            </h3>
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
              isConnected 
                ? 'text-green-700 bg-green-100 dark:bg-green-900 dark:text-green-300' 
                : 'text-red-700 bg-red-100 dark:bg-red-900 dark:text-red-300'
            }`}>
              {isConnected ? (
                <>
                  <CheckCircle className="h-4 w-4" />
                  Connected
                </>
              ) : (
                <>
                  <Unlink className="h-4 w-4" />
                  Disconnected
                </>
              )}
            </div>
          </div>

          {/* Connect/Disconnect Button */}
          <div>
            {!isConnected ? (
              <button
                onClick={handleConnect}
                disabled={isConnecting}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isConnecting ? (
                  <>
                    <Loader className="h-5 w-5 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Link className="h-5 w-5" />
                    Connect Wallet
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={handleDisconnect}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-lg transition-colors duration-200"
              >
                <Unlink className="h-5 w-5" />
                Disconnect Wallet
              </button>
            )}
          </div>
        </div>

        {/* Account Info Panel */}
        {isConnected && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
              Account Details
            </h3>
            
            {/* Account Address */}
            <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Address</span>
                <button
                  onClick={() => copyToClipboard(account)}
                  className="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                  title="Copy address"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
              <p className="font-mono text-sm text-slate-800 dark:text-slate-200 break-all">
                {account}
              </p>
              <p className="text-xs text-slate-500 mt-1">{formatAddress(account)}</p>
            </div>

            {/* Balance */}
            <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Balance</span>
              <p className="text-xl font-bold text-slate-800 dark:text-slate-200">
                {parseFloat(balance).toFixed(4)} ETH
              </p>
            </div>

            {/* Network Info */}
            <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Network</span>
              <div className="flex items-center gap-2 mt-1">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getNetworkColor(chainId)}`}>
                  {network || 'Unknown'}
                </span>
                <span className="text-xs text-slate-500">
                  Chain ID: {chainId}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Instructions */}
      {!isConnected && !error && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200">
          <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">
            How to Connect:
          </h4>
          <ol className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
            <li>1. Make sure MetaMask browser extension is installed</li>
            <li>2. Click "Connect Wallet" button above</li>
            <li>3. Select your account in MetaMask popup</li>
            <li>4. Confirm the connection</li>
          </ol>
        </div>
      )}

      {/* Connected Features Preview */}
      {isConnected && (
        <div className="mt-6 p-4 bg-green-50 dark:bg-green-900 rounded-lg border border-green-200">
          <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">
            🎉 Blockchain Features Unlocked:
          </h4>
          <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
            <li>✅ Log threats to immutable blockchain</li>
            <li>✅ Verify threat authenticity</li>
            <li>✅ Cross-organization threat sharing</li>
            <li>✅ Tamper-proof security audit trails</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default BlockchainConnector;
