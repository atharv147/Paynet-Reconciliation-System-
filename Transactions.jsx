import React from 'react';
import PaymentQueue from '../components/PaymentQueue';
import UndoLog from '../components/UndoLog';
import PaymentChecker from '../components/PaymentChecker';

export default function Transactions() {
  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Transaction Routing & Ledger adjustments</h2>
        <p className="page-subtitle">
          Manage incoming payment lines, verify transaction registry IDs, and rollback manual adjustments.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <PaymentQueue />
        
        <div className="split-layout">
          <UndoLog />
          <PaymentChecker />
        </div>
      </div>
    </div>
  );
}
