import { ethers } from 'ethers';
import web3Service from './web3Service';

// Your deployed contract address
const CONTRACT_ADDRESS = '0x80c4aA8c9dc0ED0cB45199cc40212251e9EF7d34';

// Smart contract ABI (Application Binary Interface)
const CONTRACT_ABI = [
  {
    "inputs": [
      { "internalType": "string", "name": "_cveId", "type": "string" },
      { "internalType": "string", "name": "_description", "type": "string" },
      { "internalType": "uint8", "name": "_severity", "type": "uint8" }
    ],
    "name": "addThreat",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "uint256", "name": "_threatId", "type": "uint256" }
    ],
    "name": "getThreat",
    "outputs": [
      { "internalType": "string", "name": "cveId", "type": "string" },
      { "internalType": "string", "name": "description", "type": "string" },
      { "internalType": "uint8", "name": "severity", "type": "uint8" },
      { "internalType": "address", "name": "reporter", "type": "address" },
      { "internalType": "uint256", "name": "timestamp", "type": "uint256" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "threatCount",
    "outputs": [
      { "internalType": "uint256", "name": "", "type": "uint256" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "indexed": false, "internalType": "uint256", "name": "threatId", "type": "uint256" },
      { "indexed": false, "internalType": "string", "name": "cveId", "type": "string" },
      { "indexed": false, "internalType": "address", "name": "reporter", "type": "address" }
    ],
    "name": "ThreatAdded",
    "type": "event"
  }
];

class ContractService {
  constructor() {
    this.contract = null;
    this.provider = null;
  }

  // Initialize contract connection
  async initContract() {
    try {
      if (!web3Service.isWalletConnected()) {
        throw new Error('Wallet not connected. Please connect MetaMask first.');
      }

      this.provider = web3Service.getProvider();
      const signer = web3Service.getSigner();
      
      // Create contract instance
      this.contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      
      console.log('✅ Smart contract initialized:', CONTRACT_ADDRESS);
      return true;
    } catch (error) {
      console.error('❌ Contract initialization failed:', error);
      throw error;
    }
  }

  // Add a new threat to blockchain
  async addThreat(cveId, description, severity) {
    try {
      if (!this.contract) {
        await this.initContract();
      }

      console.log('🔗 Adding threat to blockchain...');
      console.log('CVE ID:', cveId);
      console.log('Description:', description);
      console.log('Severity:', severity);

      // Validate inputs
      if (!cveId || !description || severity < 1 || severity > 10) {
        throw new Error('Invalid threat data. CVE ID and description required, severity must be 1-10.');
      }

      // Send transaction
      const transaction = await this.contract.addThreat(cveId, description, severity);
      
      console.log('📤 Transaction sent:', transaction.hash);
      
      // Wait for confirmation
      const receipt = await transaction.wait();
      
      console.log('✅ Threat added to blockchain!');
      console.log('Transaction confirmed:', receipt.transactionHash);
      console.log('Block number:', receipt.blockNumber);
      console.log('Gas used:', receipt.gasUsed.toString());

      return {
        success: true,
        transactionHash: receipt.transactionHash,
        blockNumber: receipt.blockNumber,
        gasUsed: receipt.gasUsed.toString()
      };

    } catch (error) {
      console.error('❌ Failed to add threat:', error);
      throw error;
    }
  }

  // Get threat by ID
  async getThreat(threatId) {
    try {
      if (!this.contract) {
        await this.initContract();
      }

      const threat = await this.contract.getThreat(threatId);
      
      return {
        cveId: threat[0],
        description: threat[1],
        severity: threat[2],
        reporter: threat[3],
        timestamp: new Date(threat[4] * 1000), // Convert from Unix timestamp
      };

    } catch (error) {
      console.error('❌ Failed to get threat:', error);
      throw error;
    }
  }

  // Get total threat count
  async getThreatCount() {
    try {
      if (!this.contract) {
        await this.initContract();
      }

      const count = await this.contract.threatCount();
      return parseInt(count.toString());

    } catch (error) {
      console.error('❌ Failed to get threat count:', error);
      throw error;
    }
  }

  // Get contract address
  getContractAddress() {
    return CONTRACT_ADDRESS;
  }

  // Check if contract is initialized
  isInitialized() {
    return this.contract !== null;
  }
}

// Export singleton instance
const contractService = new ContractService();
export default contractService;
