import React from 'react';

// Demonstrates Props Usage for Viva
export default function SummaryCard({ icon, label, value, colorClass = 'blue' }) {
  return (
    <div className="summary-card">
      <div className={`card-icon-wrapper ${colorClass}`}>
        {icon}
      </div>
      <div className="card-info">
        <span className="card-label">{label}</span>
        <span className="card-value">{value}</span>
      </div>
    </div>
  );
}
