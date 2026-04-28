/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
  Wallet, Link, Unlink, AlertCircle, CheckCircle, 
  Loader2, Copy, ExternalLink, ShieldCheck, Zap,
  Globe, Database, Cpu, Terminal, Radio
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

  // Arctic Forest Theme
  const theme = {
    mint: '#4ade80',
    teal: '#2dd4bf',
    crimson: '#ff003c',
    forest: '#020d0a',
    surface: '#051a14',
    border: '#0f2922',
    moss: '#648a7e'
  };

  useEffect(() => {
    checkConnection();

    web3Service.onAccountChange((newAccount) => {
      if (newAccount) {
        setAccount(newAccount);
        updateAccountInfo();
      } else {
        handleDisconnect();
      }
    });

    web3Service.onNetworkChange((newChainId) => {
      setChainId(newChainId);
      if (isConnected) updateAccountInfo();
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
        console.error("Ledger Link Failure:", error);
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
      console.error("Failed to sync ledger data");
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
    } catch (error) {
      setError(error.message);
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
  };

  const copyToClipboard = (text) => navigator.clipboard.writeText(text);

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.substring(0, 8)}...${address.substring(address.length - 6)}`;
  };

  const getNetworkStyle = (id) => {
    switch (id) {
      case 1: return { label: 'ETHEREUM MAINNET', color: theme.teal };
      case 1337: return { label: 'GANACHE LOCAL', color: theme.mint };
      case 11155111: return { label: 'SEPOLIA TESTNET', color: '#fbbf24' };
      default: return { label: 'UNKNOWN NETWORK', color: theme.moss };
    }
  };

  return (
    <div className="nordic-card p-8 bg-[#051a14] border border-[#0f2922] shadow-2xl relative overflow-hidden animate-in fade-in duration-700">
      
      {/* 🧭 HUD Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10 pb-8 border-b border-[#0f2922]">
        <div className="flex items-center gap-5">
          <div className="p-4 bg-[#2dd4bf]/10 rounded-2xl border border-[#2dd4bf]/20">
            <Wallet className="h-8 w-8 text-[#2dd4bf]" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-[#f0fdf4] uppercase tracking-tighter">Blockchain Linkage</h2>
            <p className="text-[#648a7e] text-[10px] font-black uppercase tracking-widest mt-1">Immutable Threat Ledger Authentication</p>
          </div>
        </div>

        <div className={`flex items-center gap-3 px-5 py-2.5 rounded-xl border ${isConnected ? 'bg-[#4ade80]/5 border-[#4ade80]/20' : 'bg-[#ff003c]/5 border-[#ff003c]/20'}`}>
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-[#4ade80] animate-pulse' : 'bg-[#ff003c]'}`} />
          <span style={{ color: isConnected ? theme.mint : theme.crimson }} className="text-[10px] font-black uppercase tracking-[0.2em]">
            {isConnected ? 'Ledger: Active' : 'Ledger: Offline'}
          </span>
        </div>
      </div>

      {/* ⚠️ Critical Error HUD */}
      {error && (
        <div className="mb-8 p-5 bg-[#ff003c]/10 border border-[#ff003c]/30 rounded-2xl flex items-start gap-4">
          <AlertCircle className="h-5 w-5 text-[#ff003c] mt-0.5" />
          <div className="flex-1">
            <p className="text-[#ff003c] text-[10px] font-black uppercase tracking-widest">Handshake Refused</p>
            <p className="text-white/80 text-xs font-bold mt-1 uppercase">{error}</p>
            {error.includes('MetaMask') && (
              <a href="https://metamask.io/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 mt-3 text-[10px] font-black uppercase tracking-widest text-[#2dd4bf] hover:text-[#4ade80] transition-colors">
                Initialize External Wallet <ExternalLink size={10} />
              </a>
            )}
          </div>
        </div>
      )}

      {/* Main Matrix Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Command & Protocol */}
        <div className="space-y-6">
          <div className="bg-[#010806] p-6 rounded-2xl border border-[#0f2922]">
            <h3 className="text-[#648a7e] text-[10px] font-black uppercase tracking-widest mb-6 flex items-center">
              <Terminal size={14} className="mr-2 text-[#2dd4bf]" /> Authentication Directive
            </h3>
            
            {!isConnected ? (
              <button
                onClick={handleConnect}
                disabled={isConnecting}
                className="w-full flex items-center justify-center gap-3 py-5 bg-[#2dd4bf] text-[#020d0a] font-black uppercase text-xs tracking-[0.3em] rounded-xl hover:bg-[#4ade80] transition-all shadow-lg shadow-[#2dd4bf]/10 disabled:opacity-30"
              >
                {isConnecting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Syncing Node...
                  </>
                ) : (
                  <>
                    <Link size={18} />
                    Connect Master Node
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={handleDisconnect}
                className="w-full flex items-center justify-center gap-3 py-5 bg-transparent border border-[#ff003c]/30 text-[#ff003c] font-black uppercase text-xs tracking-[0.3em] rounded-xl hover:bg-[#ff003c] hover:text-white transition-all"
              >
                <Unlink size={18} />
                Sever Ledger Link
              </button>
            )}
          </div>

          {!isConnected && !error && (
            <div className="p-6 bg-[#010806]/50 rounded-2xl border border-dashed border-[#0f2922]">
              <h4 className="text-[#f0fdf4] text-[10px] font-black uppercase tracking-widest mb-4">Onboarding Sequence</h4>
              <ul className="space-y-3 text-[10px] font-bold text-[#648a7e] uppercase tracking-wider">
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#2dd4bf] rounded-full" /> Verify MetaMask Extension</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#2dd4bf] rounded-full" /> Activate Blockchain Uplink</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#2dd4bf] rounded-full" /> Authorize Secure Signature</li>
              </ul>
            </div>
          )}
        </div>

        {/* Right Column: Node Diagnostics (Visible only when connected) */}
        {isConnected ? (
          <div className="space-y-4">
            <div className="bg-[#010806] p-6 rounded-2xl border border-[#0f2922] group hover:border-[#2dd4bf]/30 transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[9px] font-black text-[#648a7e] uppercase tracking-widest">Node Identifier</span>
                <button onClick={() => copyToClipboard(account)} className="text-[#648a7e] hover:text-[#4ade80] transition-colors p-1">
                  <Copy size={14} />
                </button>
              </div>
              <p className="font-mono text-xs text-[#2dd4bf] break-all leading-relaxed uppercase">{account}</p>
              <p className="text-[9px] font-black text-[#648a7e] mt-2 opacity-60">Verified: {formatAddress(account)}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#010806] p-6 rounded-2xl border border-[#0f2922]">
                <span className="text-[9px] font-black text-[#648a7e] uppercase tracking-widest block mb-2">Protocol Balance</span>
                <p className="text-2xl font-black text-[#f0fdf4] tracking-tighter">{parseFloat(balance).toFixed(4)} <span className="text-xs text-[#4ade80]">ETH</span></p>
              </div>

              <div className="bg-[#010806] p-6 rounded-2xl border border-[#0f2922]">
                <span className="text-[9px] font-black text-[#648a7e] uppercase tracking-widest block mb-2">Network Segment</span>
                <div className="flex items-center gap-2">
                  <Globe size={14} style={{ color: getNetworkStyle(chainId).color }} />
                  <span className="text-[10px] font-black uppercase" style={{ color: getNetworkStyle(chainId).color }}>
                    {getNetworkStyle(chainId).label}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center p-12 opacity-10">
             <Database size={160} />
          </div>
        )}
      </div>

      {/* 🚀 Protocol Modules Ribbon */}
      {isConnected && (
        <div className="mt-10 p-6 bg-[#4ade80]/5 rounded-2xl border border-[#4ade80]/20 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
             <ShieldCheck size={24} className="text-[#4ade80]" />
             <h4 className="text-[11px] font-black text-[#f0fdf4] uppercase tracking-widest">Protocol Modules Unlocked</h4>
          </div>
          <div className="flex flex-wrap gap-4">
            {['Immutable Logging', 'Chain Verification', 'Audit Trails'].map((m, i) => (
              <div key={i} className="flex items-center gap-2 text-[9px] font-black text-[#4ade80] uppercase tracking-widest bg-[#020d0a] px-3 py-1.5 rounded-lg border border-[#4ade80]/30">
                <CheckCircle size={10} /> {m}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BlockchainConnector;