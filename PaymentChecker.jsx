import React, { useState } from 'react';
import { CheckCircle, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';
import { paymentDatabase } from '../data/mockData';

export default function PaymentChecker() {
  const [txnId, setTxnId] = useState('');
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);

  // HashMap lookup (O(1) average time complexity)
  const handleVerify = (e) => {
    e.preventDefault();
    if (!txnId.trim()) return;

    const query = txnId.trim().toUpperCase();
    const match = paymentDatabase[query]; // Lookup in mock hashmap

    if (match) {
      setResult({
        success: !match.status.toLowerCase().includes('flagged'),
        data: match
      });
    } else {
      setResult({
        success: false,
        data: null
      });
    }
    setSearched(true);
  };

  return (
    <div className="panel-card">
      <div className="panel-header">
        <h3 className="panel-title">
          <ShieldCheck size={18} color="#ea580c" />
          Payment ID Checker
          <span className="dsa-badge hashmap">DSA: HashMap Lookup (O(1))</span>
        </h3>
        <p className="page-subtitle" style={{ margin: 0 }}>Instant verification of settlement records</p>
      </div>

      <div className="panel-body">
        <p className="page-subtitle" style={{ marginBottom: '16px' }}>
          Query the centralized ledger registry. Demonstrates O(1) time complexity indexing. Try entering <strong>TXN-1001</strong>, <strong>TXN-1004</strong> (flagged), or <strong>TXN-9999</strong> (not found).
        </p>

        <form onSubmit={handleVerify} className="checker-form">
          <input 
            type="text" 
            className="checker-input" 
            placeholder="Enter Transaction ID (e.g., TXN-1001)..."
            value={txnId}
            onChange={(e) => {
              setTxnId(e.target.value);
              setSearched(false); // Reset results status on typing
            }}
          />
          <button type="submit" className="btn btn-primary">
            Verify ID
          </button>
        </form>

        {searched && result && (
          <div className={`checker-result ${result.data ? (result.success ? 'success' : 'failure') : 'failure'}`}>
            {result.data ? (
              result.success ? (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <CheckCircle size={20} />
                    <strong style={{ fontSize: '1.05rem' }}>Transaction Reconciled Successfully</strong>
                  </div>
                  <div style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>
                    <p><strong>Merchant:</strong> {result.data.merchant}</p>
                    <p><strong>Amount:</strong> ${result.data.amount.toFixed(2)} USD</p>
                    <p><strong>Registry Date:</strong> {result.data.date}</p>
                    <p><strong>Clearing Status:</strong> <span style={{ fontWeight: 700 }}>{result.data.status}</span></p>
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <AlertTriangle size={20} />
                    <strong style={{ fontSize: '1.05rem' }}>Alert: Settlement Discrepancy Found</strong>
                  </div>
                  <div style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>
                    <p><strong>ID Ref:</strong> {result.data.id}</p>
                    <p><strong>Merchant:</strong> {result.data.merchant}</p>
                    <p><strong>Amount:</strong> ${result.data.amount.toFixed(2)} USD</p>
                    <p><strong>Warning:</strong> <span style={{ fontWeight: 700 }}>{result.data.status}</span> - Transfer put on hold by Compliance.</p>
                  </div>
                </div>
              )
            ) : (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <AlertTriangle size={20} />
                  <strong style={{ fontSize: '1.05rem' }}>Verification Failed: Invalid Reference ID</strong>
                </div>
                <p style={{ fontSize: '0.9rem' }}>
                  Transaction <strong>"{txnId.toUpperCase()}"</strong> was not found in the PayNet Ledger Index. Verify spelling or check if payment is still in queue.
                </p>
              </div>
            )}
          </div>
        )}

        {!searched && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.85rem', padding: '10px' }}>
            <HelpCircle size={16} />
            <span>Awaiting input query...</span>
          </div>
        )}
      </div>
    </div>
  );
}
