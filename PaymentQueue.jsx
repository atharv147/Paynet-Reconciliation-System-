import React, { useState } from 'react';
import { Play, Plus, ArrowRight, AlertCircle, RefreshCw } from 'lucide-react';
import { initialPaymentQueue } from '../data/mockData';

export default function PaymentQueue() {
  const [queue, setQueue] = useState(initialPaymentQueue);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedLog, setProcessedLog] = useState([]);

  const merchants = ["Apex Commerce", "AromaVerse Perfumes", "ByteSize Foods", "Delta Logistics", "Futura Media", "Giga Retail"];

  // Enqueue (FIFO - insert at the rear of array)
  const enqueuePayment = () => {
    const randomMerchant = merchants[Math.floor(Math.random() * merchants.length)];
    const randomAmount = (Math.random() * 900 + 10).toFixed(2);
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    const newPayment = {
      id: `PAY-${Math.floor(200 + Math.random() * 800)}`,
      merchant: randomMerchant,
      amount: parseFloat(randomAmount),
      timestamp: timeString
    };

    setQueue(prevQueue => [...prevQueue, newPayment]);
  };

  // Dequeue (FIFO - remove from front of array)
  const processPayment = () => {
    if (queue.length === 0) return;

    setIsProcessing(true);
    const itemToProcess = queue[0];

    // Simulate network delay for payment clearing
    setTimeout(() => {
      setQueue(prevQueue => prevQueue.slice(1)); // Remove the first element
      setProcessedLog(prevLog => [
        { ...itemToProcess, clearedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) },
        ...prevLog.slice(0, 4) // Keep last 5 processed logs
      ]);
      setIsProcessing(false);
    }, 1200);
  };

  return (
    <div className="panel-card">
      <div className="panel-header">
        <h3 className="panel-title">
          <Play size={18} color="#15803d" />
          Payment Processing Queue
          <span className="dsa-badge queue">DSA: Queue (FIFO)</span>
        </h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn btn-secondary btn-sm"
            onClick={enqueuePayment}
            style={{ display: 'flex', alignItems: 'center' }}
            disabled={isProcessing}
          >
            <Plus size={14} />
            <span>Enqueue</span>
          </button>
          <button 
            className={`btn btn-teal btn-sm ${queue.length === 0 || isProcessing ? 'btn-disabled' : ''}`}
            onClick={processPayment}
            style={{ display: 'flex', alignItems: 'center' }}
            disabled={queue.length === 0 || isProcessing}
          >
            {isProcessing ? <RefreshCw size={14} className="spin-animation" style={{ animation: 'spin 1.5s linear infinite' }} /> : <Play size={14} />}
            <span>{isProcessing ? "Clearing..." : "Dequeue (Process)"}</span>
          </button>
        </div>
      </div>

      <div className="panel-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <p className="page-subtitle" style={{ margin: 0 }}>
            Incoming payment requests processed in strict arrival order (First-In, First-Out).
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748b' }}>Queue Status:</span>
            {isProcessing ? (
              <span className="badge" style={{ backgroundColor: '#eff6ff', color: '#1e40af' }}>PROCESSING</span>
            ) : queue.length > 0 ? (
              <span className="badge active">READY ({queue.length} in line)</span>
            ) : (
              <span className="badge" style={{ backgroundColor: '#f1f5f9', color: '#475569' }}>EMPTY</span>
            )}
          </div>
        </div>

        {/* CSS Keyframe Animation Style inside React (since index.css doesn't have spin animation keyframe) */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}} />

        {/* Visual Queue Component */}
        <div className="queue-visualizer">
          {queue.length === 0 ? (
            <div className="queue-empty">
              <AlertCircle size={24} style={{ marginBottom: '8px', opacity: 0.5 }} />
              <p>Queue is empty. Incoming payments will appear here.</p>
            </div>
          ) : (
            queue.map((item, index) => {
              const isHead = index === 0;
              return (
                <React.Fragment key={item.id}>
                  {index > 0 && (
                    <div className="queue-arrow">
                      <ArrowRight size={18} />
                    </div>
                  )}
                  <div className={`queue-element ${isHead ? 'first-in-queue' : ''}`}>
                    {isHead && <div className="queue-badge-head">FRONT (FIFO)</div>}
                    <div className="queue-id">{item.id}</div>
                    <div className="queue-name">{item.merchant}</div>
                    <div className="queue-amt">${item.amount.toFixed(2)}</div>
                    <div className="queue-time">{item.timestamp}</div>
                  </div>
                </React.Fragment>
              );
            })
          )}
        </div>

        {/* Processed Transactions Log */}
        {processedLog.length > 0 && (
          <div style={{ marginTop: '20px' }}>
            <h4 style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 600, textTransform: 'uppercase', marginBottom: '8px' }}>
              Recently Cleared Transactions (Settled Ledger)
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {processedLog.map((log) => (
                <div 
                  key={log.id} 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '8px 16px',
                    backgroundColor: '#f8fafc',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0',
                    fontSize: '0.8rem'
                  }}
                >
                  <span><strong>{log.id}</strong>: Transferred ${log.amount.toFixed(2)} from <strong>{log.merchant}</strong></span>
                  <span style={{ color: '#10b981', fontWeight: 600 }}>Cleared at {log.clearedAt}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
