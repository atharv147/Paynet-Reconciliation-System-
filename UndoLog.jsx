import React, { useState } from 'react';
import { RotateCcw, Plus, AlertCircle } from 'lucide-react';
import { initialLedgerStack } from '../data/mockData';

export default function UndoLog() {
  const [stack, setStack] = useState(initialLedgerStack);

  const mockMerchants = ["Apex Commerce", "AromaVerse Perfumes", "ByteSize Foods", "Delta Logistics", "Futura Media", "Giga Retail"];
  const adjustmentTypes = ["Chargeback Dispute", "Fee Settlement", "System Overdraft Correction", "Reconciliation Credit"];

  // Push operation on Stack (LIFO)
  const addAdjustment = () => {
    const randomMerchant = mockMerchants[Math.floor(Math.random() * mockMerchants.length)];
    const randomType = adjustmentTypes[Math.floor(Math.random() * adjustmentTypes.length)];
    const randomAmount = Math.floor(Math.random() * 800) + 50;
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    const newRecord = {
      id: `ADJ-${Math.floor(100 + Math.random() * 900)}`,
      merchant: randomMerchant,
      amount: parseFloat(randomAmount.toFixed(2)),
      type: randomType,
      timestamp: timeString
    };

    setStack(prevStack => [...prevStack, newRecord]); // Appends to the end (top of stack)
  };

  // Pop operation on Stack (LIFO)
  const undoLastAdjustment = () => {
    if (stack.length === 0) return;
    setStack(prevStack => prevStack.slice(0, -1)); // Removes the last element (top of stack)
  };

  return (
    <div className="panel-card">
      <div className="panel-header">
        <h3 className="panel-title">
          <RotateCcw size={18} color="#db2777" />
          Money Change Undo Log
          <span className="dsa-badge stack">DSA: Stack (LIFO)</span>
        </h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn btn-secondary btn-sm"
            onClick={addAdjustment}
            style={{ display: 'flex', alignItems: 'center' }}
          >
            <Plus size={14} />
            <span>Push Record</span>
          </button>
          <button 
            className="btn btn-danger btn-sm"
            onClick={undoLastAdjustment}
            disabled={stack.length === 0}
            style={{ display: 'flex', alignItems: 'center' }}
          >
            <RotateCcw size={14} />
            <span>Pop (Undo)</span>
          </button>
        </div>
      </div>
      
      <div className="panel-body">
        <p className="page-subtitle" style={{ marginBottom: '16px' }}>
          Simulates real-time ledger edits. Undoing pops the top record from the stack.
        </p>

        <div className="stack-container">
          {stack.length === 0 ? (
            <div className="stack-empty">
              <AlertCircle size={24} style={{ marginBottom: '8px', opacity: 0.5 }} />
              <p>Ledger Stack is Empty</p>
            </div>
          ) : (
            stack.map((item, index) => {
              const isTop = index === stack.length - 1;
              return (
                <div 
                  key={item.id} 
                  className={`stack-element ${isTop ? 'top-of-stack' : ''}`}
                >
                  <div className="stack-content">
                    <span className="stack-title">
                      {item.merchant} - <span style={{ color: '#db2777', fontWeight: 500 }}>{item.type}</span>
                    </span>
                    <span className="stack-meta">
                      ID: {item.id} • Registered at {item.timestamp}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {isTop && <span className="stack-badge">TOP (LIFO)</span>}
                    <span className="stack-value">
                      +${item.amount.toFixed(2)}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
