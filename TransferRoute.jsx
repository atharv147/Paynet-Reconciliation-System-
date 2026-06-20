import React, { useState, useEffect } from 'react';
import { Route, ArrowRight, Zap, RefreshCw } from 'lucide-react';
import { bankNodes, bankAdjacencyList } from '../data/mockData';

export default function TransferRoute() {
  const [source, setSource] = useState('Chase');
  const [destination, setDestination] = useState('HSBC');
  const [routeInfo, setRouteInfo] = useState({ path: [], fee: 0 });

  // Dijkstra's Shortest Path Algorithm (Single Source Shortest Path)
  const calculateCheapestRoute = (src, dst) => {
    if (src === dst) {
      return { path: [src], fee: 0 };
    }

    const nodes = Object.keys(bankAdjacencyList);
    const distances = {};
    const previous = {};
    const unvisited = new Set(nodes);

    // Step 1: Initialization
    for (const node of nodes) {
      distances[node] = Infinity;
      previous[node] = null;
    }
    distances[src] = 0;

    // Step 2: Main loop
    while (unvisited.size > 0) {
      // Find unvisited node with the smallest distance
      let minNode = null;
      for (const node of unvisited) {
        if (minNode === null || distances[node] < distances[minNode]) {
          minNode = node;
        }
      }

      // If we cannot reach any other nodes or we reached the destination
      if (distances[minNode] === Infinity || minNode === dst) {
        break;
      }

      unvisited.delete(minNode);

      // Step 3: Relaxation of edges
      const neighbors = bankAdjacencyList[minNode];
      for (const neighbor of neighbors) {
        if (!unvisited.has(neighbor.node)) continue;
        
        const altDist = distances[minNode] + neighbor.fee;
        if (altDist < distances[neighbor.node]) {
          distances[neighbor.node] = altDist;
          previous[neighbor.node] = minNode;
        }
      }
    }

    // Step 4: Reconstruct the shortest path
    const path = [];
    let current = dst;
    while (current !== null) {
      path.push(current);
      current = previous[current];
    }
    path.reverse();

    // Check if path is actually reachable from source
    if (path[0] === src) {
      return {
        path: path,
        fee: parseFloat(distances[dst].toFixed(2))
      };
    } else {
      return { path: [], fee: 0 };
    }
  };

  // Run Dijkstra whenever source or destination changes
  useEffect(() => {
    const result = calculateCheapestRoute(source, destination);
    setRouteInfo(result);
  }, [source, destination]);

  return (
    <div className="panel-card">
      <div className="panel-header">
        <h3 className="panel-title">
          <Route size={18} color="#2563eb" />
          Cheapest Clearing Route Finder
          <span className="dsa-badge greedy">DSA: Dijkstra's Algorithm</span>
        </h3>
        <p className="page-subtitle" style={{ margin: 0 }}>Computes optimal low-cost transaction channels</p>
      </div>

      <div className="panel-body">
        <p className="page-subtitle" style={{ marginBottom: '16px' }}>
          Applies Dijkstra's greedy pathfinding algorithm on the interbank graph to find routing channels that minimize commission fees.
        </p>

        <div className="path-selector-form">
          <div className="form-group">
            <label>Source Origin Bank</label>
            <select 
              className="form-select" 
              value={source} 
              onChange={(e) => setSource(e.target.value)}
            >
              {bankNodes.map(node => (
                <option key={node.id} value={node.id}>
                  {node.name} ({node.id})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Destination Clearing Bank</label>
            <select 
              className="form-select" 
              value={destination} 
              onChange={(e) => setDestination(e.target.value)}
            >
              {bankNodes.map(node => (
                <option key={node.id} value={node.id}>
                  {node.name} ({node.id})
                </option>
              ))}
            </select>
          </div>
        </div>

        {source === destination ? (
          <div style={{ textAlign: 'center', padding: '24px', backgroundColor: '#fef3c7', borderRadius: '12px', border: '1px solid #f59e0b', color: '#78350f', fontSize: '0.9rem' }}>
            Origin and Destination are the same bank. No transfer routing is required (Internal settlement fee = 0%).
          </div>
        ) : routeInfo.path.length > 0 ? (
          <div className="route-results">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '10px', marginBottom: '12px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Zap size={14} color="#f59e0b" />
                Optimal Path Found
              </span>
              <span style={{ fontSize: '0.85rem', color: '#1e293b' }}>
                Total Fee: <strong style={{ color: '#ef4444', fontFamily: 'var(--font-mono)' }}>{routeInfo.fee.toFixed(2)}%</strong>
              </span>
            </div>
            
            <div className="route-path-container">
              {routeInfo.path.map((nodeId, idx) => {
                const isSrc = idx === 0;
                const isDst = idx === routeInfo.path.length - 1;
                const bankName = bankNodes.find(n => n.id === nodeId)?.name;

                return (
                  <React.Fragment key={nodeId}>
                    {idx > 0 && <ArrowRight size={16} className="route-arrow" />}
                    <div 
                      className={`route-step ${isSrc ? 'src' : isDst ? 'dst' : ''}`}
                      title={bankName}
                    >
                      {nodeId}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
            <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '12px' }}>
              * Transactions are routed from <strong>{source}</strong> to <strong>{destination}</strong> via intermediary clearing agents to bypass expensive payment channels.
            </p>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '24px', backgroundColor: '#fee2e2', borderRadius: '12px', border: '1px solid #f87171', color: '#991b1b', fontSize: '0.9rem' }}>
            No viable route exists between <strong>{source}</strong> and <strong>{destination}</strong> in the current clearing topology.
          </div>
        )}
      </div>
    </div>
  );
}
