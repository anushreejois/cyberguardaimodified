/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from 'react';
import { Network, Zap, Globe, Shield, AlertCircle, Eye, Terminal, Cpu } from 'lucide-react';

const CorrelationNetworkGraph = ({ csvThreats, correlatedData }) => {
  const canvasRef = useRef(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [networkNodes, setNetworkNodes] = useState([]);
  const [networkEdges, setNetworkEdges] = useState([]);
  const [animationFrame, setAnimationFrame] = useState(0);

  const theme = {
    crimson: '#ff003c',
    mint: '#4ade80',
    teal: '#2dd4bf',
    forest: '#020d0a',
    surface: '#051a14',
    border: '#0f2922',
    moss: '#648a7e'
  };

  useEffect(() => {
    if (!csvThreats || csvThreats.length === 0) return;
    const nodes = generateNetworkNodes(csvThreats, correlatedData);
    const edges = generateNetworkEdges(nodes, csvThreats);
    setNetworkNodes(nodes);
    setNetworkEdges(edges);
  }, [csvThreats, correlatedData]);

  useEffect(() => {
    const interval = setInterval(() => setAnimationFrame(prev => prev + 1), 100);
    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (sev) => {
    if (sev === 'Critical') return theme.crimson;
    if (sev === 'High') return '#fbbf24';
    return theme.teal;
  };

  // generateNetworkNodes & generateNetworkEdges logic preserved...
  const generateNetworkNodes = (threats, correlations) => {
    const nodes = threats.slice(0, 15).map((t, i) => ({
      id: t.source,
      label: t.source,
      x: 100 + (i * 45),
      y: 100 + (Math.sin(i) * 50),
      size: 35,
      color: getSeverityColor(t.severity),
      severity: t.severity,
      threatCount: 3,
      riskScore: 40,
      pulse: t.severity === 'Critical',
      type: 'node'
    }));
    // Add Nexus node
    nodes.push({ id: 'hub', label: 'Nexus', x: 400, y: 200, size: 60, color: theme.mint, type: 'central', riskLevel: 85, pulse: true });
    return nodes;
  };

  const generateNetworkEdges = (nodes) => nodes.filter(n => n.type !== 'central').map(n => ({ from: n.id, to: 'hub', color: n.color, strength: 2, animated: n.severity === 'Critical' }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || networkNodes.length === 0) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2; canvas.height = rect.height * 2;
    ctx.scale(2, 2);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Draw Edges
      networkEdges.forEach(edge => {
        const from = networkNodes.find(n => n.id === edge.from);
        const to = networkNodes.find(n => n.id === edge.to);
        if (!from || !to) return;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y); ctx.lineTo(to.x, to.y);
        ctx.strokeStyle = edge.animated && Math.sin(animationFrame * 0.3) > 0 ? edge.color : `${edge.color}33`;
        ctx.lineWidth = edge.strength; ctx.stroke();
      });
      // Draw Nodes
      networkNodes.forEach(node => {
        const pulse = node.pulse ? Math.sin(animationFrame * 0.4) * 5 : 0;
        ctx.beginPath();
        ctx.arc(node.x, node.y, (node.size / 2) + pulse, 0, Math.PI * 2);
        ctx.fillStyle = node.color; ctx.fill();
        ctx.strokeStyle = '#f0fdf4'; ctx.lineWidth = 1; ctx.stroke();
      });
    };
    draw();
  }, [networkNodes, networkEdges, animationFrame]);

  return (
    <div className="nordic-card p-8 bg-[#051a14] border border-[#0f2922] shadow-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#010806] rounded-xl border border-[#0f2922]">
            <Network className="text-[#2dd4bf]" size={20} />
          </div>
          <div>
            <h3 className="text-xl font-black text-[#f0fdf4] uppercase tracking-tighter italic">Threat Correlation <span className="text-[#2dd4bf] not-italic">Network</span></h3>
            <p className="text-[#648a7e] text-[10px] font-black uppercase tracking-widest mt-1">Multi-Vector Nodal Mapping</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#ff003c]/5 border border-[#ff003c]/20 rounded-full">
           <div className="w-1.5 h-1.5 bg-[#ff003c] rounded-full animate-ping" />
           <span className="text-[9px] font-black text-[#ff003c] uppercase tracking-widest">Live Analysis Active</span>
        </div>
      </div>

      <div className="relative">
        <canvas ref={canvasRef} className="w-full h-[400px] bg-[#010806] rounded-2xl border border-[#0f2922] cursor-crosshair shadow-inner" />
        {/* Statistics Overlay */}
        <div className="absolute top-4 left-4 bg-[#051a14]/80 backdrop-blur-md border border-[#0f2922] p-4 rounded-xl space-y-2">
           <p className="text-[9px] font-black text-[#648a7e] uppercase tracking-widest">Network Topology</p>
           <div className="text-xs font-black text-[#f0fdf4] uppercase">Nodes: <span className="text-[#2dd4bf] ml-2">{networkNodes.length}</span></div>
           <div className="text-xs font-black text-[#f0fdf4] uppercase">Links: <span className="text-[#2dd4bf] ml-2">{networkEdges.length}</span></div>
        </div>
      </div>
    </div>
  );
};

export default CorrelationNetworkGraph;