import { ethers } from 'ethers';

class Web3Service {
    constructor() {
        this.provider = null;
        this.signer = null;
        this.account = null;
        this.isConnected = false;
    }

    // Connect to MetaMask wallet
    async connectWallet() {
        try {
            console.log('🔗 Attempting to connect to MetaMask...');

            // Check if MetaMask is installed
            if (typeof window.ethereum === 'undefined') {
                throw new Error('MetaMask is not installed. Please install MetaMask browser extension.');
            }

            // Request account access
            const accounts = await window.ethereum.request({
                method: 'eth_requestAccounts'
            });

            if (accounts.length === 0) {
                throw new Error('No accounts found. Please create an account in MetaMask.');
            }

            // Setup provider and signer - FIXED IMPORT
            this.provider = new ethers.BrowserProvider(window.ethereum);
            this.signer = await this.provider.getSigner();
            this.account = accounts[0];
            this.isConnected = true;

            console.log('✅ Wallet connected:', this.account);

            // Get network info
            const network = await this.provider.getNetwork();
            console.log('🌐 Connected to network:', network.name, 'Chain ID:', network.chainId);

            // Get balance
            const balance = await this.provider.getBalance(this.account);
            const balanceInEth = ethers.formatEther(balance);
            console.log('💰 Account balance:', balanceInEth, 'ETH');

            return {
                success: true,
                account: this.account,
                balance: balanceInEth,
                network: network.name,
                chainId: Number(network.chainId)
            };

        } catch (error) {
            console.error('❌ Wallet connection failed:', error.message);
            this.isConnected = false;
            throw error;
        }
    }

    // Disconnect wallet
    async disconnectWallet() {
        this.provider = null;
        this.signer = null;
        this.account = null;
        this.isConnected = false;
        console.log('🔌 Wallet disconnected');
    }

    // Get current account info
    async getAccountInfo() {
        if (!this.isConnected) {
            throw new Error('Wallet not connected');
        }

        const balance = await this.provider.getBalance(this.account);
        const network = await this.provider.getNetwork();

        return {
            account: this.account,
            balance: ethers.formatEther(balance),
            network: network.name,
            chainId: Number(network.chainId)
        };
    }

    // Check if wallet is connected
    isWalletConnected() {
        return this.isConnected && this.account !== null;
    }

    // Listen for account changes
    onAccountChange(callback) {
        if (window.ethereum) {
            window.ethereum.on('accountsChanged', (accounts) => {
                if (accounts.length === 0) {
                    this.disconnectWallet();
                    callback(null);
                } else {
                    this.account = accounts[0];
                    callback(accounts[0]);
                }
            });
        }
    }

    // Listen for network changes
    onNetworkChange(callback) {
        if (window.ethereum) {
            window.ethereum.on('chainChanged', (chainId) => {
                console.log('🔄 Network changed to chain ID:', parseInt(chainId, 16));
                callback(parseInt(chainId, 16));
            });
        }
    }

    // Get provider (for smart contracts)
    getProvider() {
        return this.provider;
    }

    // Get signer (for transactions)
    getSigner() {
        return this.signer;
    }

    // Format ETH amount
    formatEther(amount) {
        return ethers.formatEther(amount);
    }

    // Parse ETH amount
    parseEther(amount) {
        return ethers.parseEther(amount.toString());
    }
}

// Export singleton instance
const web3Service = new Web3Service();
export default web3Service;
