import React, { useState } from 'react';
import { Network, Info, Link2 } from 'lucide-react';
import { bankNodes, bankEdges, bankAdjacencyList } from '../data/mockData';

export default function NetworkHub() {
  const [selectedNode, setSelectedNode] = useState(null);

  const handleNodeClick = (nodeId) => {
    if (selectedNode === nodeId) {
      setSelectedNode(null); // Deselect on double-click
    } else {
      setSelectedNode(nodeId);
    }
  };

  // Get current adjacent nodes for highlighting
  const getAdjacentNodes = () => {
    if (!selectedNode) return [];
    return bankAdjacencyList[selectedNode].map(edge => edge.node);
  };

  const adjacentNodes = getAdjacentNodes();
  const selectedBankInfo = bankNodes.find(n => n.id === selectedNode);

  return (
    <div className="panel-card">
      <div className="panel-header">
        <h3 className="panel-title">
          <Network size={18} color="#0d9488" />
          Clearing Network Hub
          <span className="dsa-badge graph">DSA: Graph Representation</span>
        </h3>
        <p className="page-subtitle" style={{ margin: 0 }}>Visual routing network of settlement nodes</p>
      </div>

      <div className="panel-body">
        <p className="page-subtitle" style={{ marginBottom: '16px' }}>
          Interbank payment channels mapped as a Graph G = (V, E). Click a bank node to inspect its active routing adjacencies.
        </p>

        <div className="split-layout" style={{ gridTemplateColumns: '3fr 2fr' }}>
          
          {/* SVG Graph Visualizer */}
          <div className="graph-container">
            <svg className="network-svg" viewBox="0 0 600 400">
              
              {/* Draw Edges first so nodes render on top */}
              {bankEdges.map((edge, index) => {
                const sourceNode = bankNodes.find(n => n.id === edge.from);
                const targetNode = bankNodes.find(n => n.id === edge.to);
                
                if (!sourceNode || !targetNode) return null;

                // Check if this edge is active/highlighted
                const isEdgeHighlighted = selectedNode && (
                  (edge.from === selectedNode) || 
                  (edge.to === selectedNode)
                );

                return (
                  <g key={`edge-${index}`}>
                    <line
                      x1={sourceNode.x}
                      y1={sourceNode.y}
                      x2={targetNode.x}
                      y2={targetNode.y}
                      className={`graph-edge ${isEdgeHighlighted ? 'highlighted' : ''}`}
                    />
                    {/* Draw Fee Labels in center of lines */}
                    <rect
                      x={(sourceNode.x + targetNode.x) / 2 - 16}
                      y={(sourceNode.y + targetNode.y) / 2 - 8}
                      width="32"
                      height="16"
                      rx="3"
                      fill="#fff"
                      stroke="#cbd5e1"
                      strokeWidth="1"
                    />
                    <text
                      x={(sourceNode.x + targetNode.x) / 2}
                      y={(sourceNode.y + targetNode.y) / 2 + 3}
                      className="graph-edge-text"
                      textAnchor="middle"
                    >
                      {edge.feePercent}%
                    </text>
                  </g>
                );
              })}

              {/* Draw Nodes */}
              {bankNodes.map((node) => {
                const isSelected = selectedNode === node.id;
                const isAdjacent = adjacentNodes.includes(node.id);
                
                // Determine styling classes
                let nodeClass = "graph-node";
                if (isSelected) nodeClass += " active";
                
                return (
                  <g 
                    key={node.id} 
                    className={nodeClass}
                    onClick={() => handleNodeClick(node.id)}
                    transform={`translate(${node.x}, ${node.y})`}
                  >
                    {/* Ripple/Glow Circle for adjacent or active nodes */}
                    {(isSelected || isAdjacent) && (
                      <circle 
                        r="32" 
                        fill={isSelected ? "rgba(37, 99, 235, 0.15)" : "rgba(13, 148, 136, 0.1)"}
                        stroke="none"
                      />
                    )}
                    <circle 
                      r="22" 
                      style={{
                        stroke: isSelected ? '#2563eb' : isAdjacent ? '#0d9488' : '#64748b',
                        strokeWidth: isSelected || isAdjacent ? 3 : 2,
                        fill: '#fff'
                      }}
                    />
                    <text y="4">
                      {node.id}
                    </text>
                    
                    {/* Hover tooltip for full name */}
                    <text y="-28" style={{ fontSize: '10px', fill: '#64748b', fontWeight: 600 }}>
                      {node.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Node Inspector Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {selectedNode ? (
              <div style={{ padding: '20px', border: '1px solid #e2e8f0', borderRadius: '12px', height: '100%', backgroundColor: '#fff' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a', fontWeight: 600, fontSize: '1.05rem', marginBottom: '8px' }}>
                  <Info size={16} color="#2563eb" />
                  {selectedBankInfo.name} ({selectedBankInfo.id})
                </h4>
                <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '16px' }}>
                  Primary clearing gateway coordinates: X:{selectedBankInfo.x}, Y:{selectedBankInfo.y}
                </p>
                
                <h5 style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 600, color: '#334155', borderBottom: '1px solid #e2e8f0', paddingBottom: '6px', marginBottom: '10px' }}>
                  <Link2 size={14} />
                  Active Adjacencies (Connected Channels)
                </h5>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {bankAdjacencyList[selectedNode].map((adj, i) => {
                    const fullAdjName = bankNodes.find(n => n.id === adj.node)?.name;
                    return (
                      <div 
                        key={i} 
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '10px 14px',
                          backgroundColor: '#f0fdfa',
                          borderRadius: '8px',
                          border: '1px solid rgba(13, 148, 136, 0.15)',
                          fontSize: '0.85rem'
                        }}
                      >
                        <span style={{ fontWeight: 600, color: '#0f766e' }}>{adj.node} <span style={{ fontWeight: 400, fontSize: '0.75rem', color: '#64748b' }}>({fullAdjName})</span></span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#0d9488' }}>{adj.fee}% commission</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div 
                style={{ 
                  padding: '24px', 
                  border: '1px dashed #e2e8f0', 
                  borderRadius: '12px', 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  textAlign: 'center',
                  color: '#64748b',
                  backgroundColor: '#fff'
                }}
              >
                <Network size={36} style={{ marginBottom: '12px', opacity: 0.4 }} />
                <h4 style={{ fontWeight: 600, color: '#334155', fontSize: '0.95rem', marginBottom: '4px' }}>No Gateway Selected</h4>
                <p style={{ fontSize: '0.8rem' }}>Click any circle node in the graph visualization to inspect its adjacency matrix links.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
