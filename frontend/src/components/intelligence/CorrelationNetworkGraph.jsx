/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
// src/components/intelligence/CorrelationNetworkGraph.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Network, Zap, Globe, Shield, AlertCircle, Eye } from 'lucide-react';

const CorrelationNetworkGraph = ({ csvThreats, correlatedData }) => {
  const canvasRef = useRef(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [networkNodes, setNetworkNodes] = useState([]);
  const [networkEdges, setNetworkEdges] = useState([]);
  const [animationFrame, setAnimationFrame] = useState(0);

  // Generate network data from CSV correlations
  useEffect(() => {
    if (!csvThreats || csvThreats.length === 0) return;
    
    const nodes = generateNetworkNodes(csvThreats, correlatedData);
    const edges = generateNetworkEdges(nodes, csvThreats);
    
    setNetworkNodes(nodes);
    setNetworkEdges(edges);
  }, [csvThreats, correlatedData]);

  // Animation loop for dynamic network
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationFrame(prev => prev + 1);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const generateNetworkNodes = (threats, correlations) => {
    const nodes = [];
    const ipGroups = new Map();
    
    // Group threats by IP
    threats.forEach(threat => {
      const ip = threat.source;
      if (!ipGroups.has(ip)) {
        ipGroups.set(ip, {
          ip,
          threats: [],
          totalSeverity: 0,
          countries: new Set(),
          threatTypes: new Set()
        });
      }
      
      const group = ipGroups.get(ip);
      group.threats.push(threat);
      group.totalSeverity += getSeverityScore(threat.severity);
      group.countries.add(threat.location?.country || 'Unknown');
      group.threatTypes.add(threat.threatType || threat.type || 'Unknown');
    });

    // Convert to network nodes
    Array.from(ipGroups.values()).forEach((group, index) => {
      const severity = group.threats[0]?.severity || 'Low';
      const size = Math.max(20, Math.min(60, group.threats.length * 8));
      
      nodes.push({
        id: group.ip,
        label: group.ip,
        x: 150 + (index % 8) * 100 + Math.cos(index) * 80,
        y: 150 + Math.floor(index / 8) * 100 + Math.sin(index) * 80,
        size,
        color: getSeverityColor(severity),
        severity,
        threatCount: group.threats.length,
        countries: Array.from(group.countries),
        threatTypes: Array.from(group.threatTypes),
        riskScore: group.totalSeverity,
        pulse: severity === 'Critical',
        connections: []
      });
    });

    // Add central correlation node
    if (correlations?.attackCampaigns?.length > 0) {
      nodes.push({
        id: 'correlation-center',
        label: 'Threat Nexus',
        x: 400,
        y: 300,
        size: 80,
        color: '#8b5cf6',
        type: 'central',
        campaigns: correlations.attackCampaigns.length,
        riskLevel: correlations.riskPredictions?.nextHourRisk || 0,
        pulse: true
      });
    }

    return nodes;
  };

  const generateNetworkEdges = (nodes, threats) => {
    const edges = [];
    const centralNode = nodes.find(n => n.type === 'central');
    
    if (centralNode) {
      // Connect high-risk nodes to central correlation hub
      nodes.forEach(node => {
        if (node.type !== 'central' && node.riskScore > 15) {
          edges.push({
            from: node.id,
            to: centralNode.id,
            strength: Math.min(5, node.riskScore / 5),
            color: node.severity === 'Critical' ? '#ef4444' : '#f59e0b',
            animated: node.severity === 'Critical'
          });
        }
      });
    }

    // Connect nodes with similar threat patterns
    for (let i = 0; i < nodes.length - 1; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const nodeA = nodes[i];
        const nodeB = nodes[j];
        
        if (nodeA.type === 'central' || nodeB.type === 'central') continue;
        
        // Check if they share threat types or countries
        const sharedTypes = nodeA.threatTypes?.filter(t => nodeB.threatTypes?.includes(t)) || [];
        const sharedCountries = nodeA.countries?.filter(c => nodeB.countries?.includes(c)) || [];
        
        if (sharedTypes.length > 0 || sharedCountries.length > 0) {
          edges.push({
            from: nodeA.id,
            to: nodeB.id,
            strength: sharedTypes.length + sharedCountries.length,
            color: '#64748b',
            dashed: true
          });
        }
      }
    }

    return edges;
  };

  const getSeverityScore = (severity) => {
    const scores = { Critical: 10, High: 7, Medium: 4, Low: 1 };
    return scores[severity] || 1;
  };

  const getSeverityColor = (severity) => {
    const colors = {
      Critical: '#ef4444',
      High: '#f97316', 
      Medium: '#eab308',
      Low: '#22c55e'
    };
    return colors[severity] || '#64748b';
  };

  // Canvas drawing effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || networkNodes.length === 0) return;

    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);

    // Clear canvas
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw edges
    networkEdges.forEach(edge => {
      const fromNode = networkNodes.find(n => n.id === edge.from);
      const toNode = networkNodes.find(n => n.id === edge.to);
      
      if (!fromNode || !toNode) return;

      ctx.beginPath();
      ctx.moveTo(fromNode.x, fromNode.y);
      ctx.lineTo(toNode.x, toNode.y);
      ctx.strokeStyle = edge.animated ? 
        `${edge.color}${Math.sin(animationFrame * 0.3) > 0 ? 'ff' : '33'}` : 
        `${edge.color}66`;
      ctx.lineWidth = edge.strength || 1;
      if (edge.dashed) ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Draw nodes
    networkNodes.forEach(node => {
      const pulseSize = node.pulse ? 
        node.size + Math.sin(animationFrame * 0.4) * 8 : 
        node.size;

      // Node shadow
      ctx.beginPath();
      ctx.arc(node.x + 2, node.y + 2, pulseSize / 2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fill();

      // Main node
      ctx.beginPath();
      ctx.arc(node.x, node.y, pulseSize / 2, 0, Math.PI * 2);
      ctx.fillStyle = node.color;
      ctx.fill();
      
      // Node border
      ctx.beginPath();
      ctx.arc(node.x, node.y, pulseSize / 2, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Node label
      if (pulseSize > 25) {
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(
          node.type === 'central' ? '🧠' : '🔗', 
          node.x, 
          node.y + 3
        );
      }
    });

  }, [networkNodes, networkEdges, animationFrame]);

  const handleNodeClick = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Find clicked node
    const clickedNode = networkNodes.find(node => {
      const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2);
      return distance <= node.size / 2;
    });

    setSelectedNode(clickedNode);
  };

  return (
    <div className="backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold bg-gradient-to-r from-purple-800 to-blue-600 bg-clip-text text-transparent flex items-center gap-3">
          <Network className="text-purple-600" />
          Threat Correlation Network
        </h3>
        
        <div className="flex items-center gap-2 text-sm text-blue-700">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <span>Live Analysis</span>
        </div>
      </div>

      {/* Network Visualization */}
      <div className="relative">
        <canvas 
          ref={canvasRef}
          onClick={handleNodeClick}
          className="w-full h-96 bg-gradient-to-br from-blue-50/50 to-purple-50/50 rounded-xl border border-white/40 cursor-pointer"
          style={{ imageRendering: 'pixelated' }}
        />

        {/* Network Stats Overlay */}
        <div className="absolute top-4 left-4 backdrop-blur-sm bg-white/70 border border-white/50 rounded-lg p-3">
          <div className="text-xs text-blue-800 space-y-1">
            <div><strong>Nodes:</strong> {networkNodes.length}</div>
            <div><strong>Connections:</strong> {networkEdges.length}</div>
            <div><strong>Active Threats:</strong> {csvThreats?.length || 0}</div>
          </div>
        </div>

        {/* Legend */}
        <div className="absolute top-4 right-4 backdrop-blur-sm bg-white/70 border border-white/50 rounded-lg p-3">
          <div className="text-xs text-blue-800 space-y-2">
            <div className="font-semibold">Threat Severity</div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>Critical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span>High</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span>Medium</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Low</span>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Node Details */}
      {selectedNode && (
        <div className="mt-6 backdrop-blur-sm bg-white/60 border border-white/50 rounded-xl p-4">
          <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
            <Eye className="w-4 h-4" />
            {selectedNode.type === 'central' ? 'Threat Correlation Hub' : `IP: ${selectedNode.label}`}
          </h4>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            {selectedNode.type === 'central' ? (
              <>
                <div>
                  <div className="font-semibold text-purple-700">Active Campaigns</div>
                  <div className="text-blue-800">{selectedNode.campaigns}</div>
                </div>
                <div>
                  <div className="font-semibold text-purple-700">Risk Level</div>
                  <div className="text-blue-800">{selectedNode.riskLevel}%</div>
                </div>
                <div>
                  <div className="font-semibold text-purple-700">Status</div>
                  <div className="text-red-600 font-bold">Active Correlation</div>
                </div>
                <div>
                  <div className="font-semibold text-purple-700">Type</div>
                  <div className="text-blue-800">Intelligence Hub</div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <div className="font-semibold text-blue-700">Threats</div>
                  <div className="text-blue-800">{selectedNode.threatCount}</div>
                </div>
                <div>
                  <div className="font-semibold text-blue-700">Severity</div>
                  <div className={`font-bold ${
                    selectedNode.severity === 'Critical' ? 'text-red-600' :
                    selectedNode.severity === 'High' ? 'text-orange-600' :
                    selectedNode.severity === 'Medium' ? 'text-yellow-600' :
                    'text-green-600'
                  }`}>{selectedNode.severity}</div>
                </div>
                <div>
                  <div className="font-semibold text-blue-700">Countries</div>
                  <div className="text-blue-800">{selectedNode.countries?.join(', ')}</div>
                </div>
                <div>
                  <div className="font-semibold text-blue-700">Risk Score</div>
                  <div className="text-blue-800">{selectedNode.riskScore}</div>
                </div>
              </>
            )}
          </div>
          
          {selectedNode.threatTypes && (
            <div className="mt-3">
              <div className="font-semibold text-blue-700 mb-2">Threat Types:</div>
              <div className="flex flex-wrap gap-2">
                {selectedNode.threatTypes.map((type, index) => (
                  <span key={index} className="text-xs bg-blue-500/20 text-blue-700 px-2 py-1 rounded-full border border-blue-300/50">
                    {type}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Network Instructions */}
      <div className="mt-4 text-xs text-blue-600/70 text-center">
        Click on network nodes to view detailed threat intelligence • Animated connections indicate active campaigns
      </div>
    </div>
  );
};

export default CorrelationNetworkGraph;
