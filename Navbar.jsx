import React, { useState, useEffect } from 'react';
import { Activity, Clock } from 'lucide-react';

export default function Navbar() {
  const [time, setTime] = useState(new Date());

  // Demonstrates useEffect Hook for Viva
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <nav className="navbar">
      <div className="nav-brand-title">
        <Activity size={20} color="#2563eb" />
        PayNet <span>Reconciliation Hub</span>
      </div>
      
      <div className="nav-right">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#64748b' }}>
          <Clock size={16} />
          <span>{time.toLocaleTimeString()}</span>
        </div>
        <div className="status-badge">
          <div className="status-dot"></div>
          <span>Clearing Engine Active</span>
        </div>
      </div>
    </nav>
  );
}
