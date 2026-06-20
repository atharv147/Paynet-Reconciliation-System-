import React from 'react';
import { Users, Activity, DollarSign, Clock, Building, Landmark } from 'lucide-react';
import SummaryCard from '../components/SummaryCard';
import NetworkHub from '../components/NetworkHub';
import TransferRoute from '../components/TransferRoute';
import CurrencyBalancer from '../components/CurrencyBalancer';
import { initialMetrics } from '../data/mockData';

export default function Dashboard() {
  const formatRevenue = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div>
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <h2 className="welcome-title">PayNet clearing & settlement dashboard</h2>
        <p className="welcome-desc">
          Micro-transaction reconciliation engine. Mapped with core data structures (Queue, Stack, HashMap, Graph Routing) and greedy algorithms for academic demonstration.
        </p>
        <span className="viva-note">CASE STUDY PRESENTATION READY • VIVA FRIENDLY LABELS ACTIVE</span>
      </div>

      {/* Summary Cards Grid */}
      <div className="card-grid">
        <SummaryCard 
          icon={<Users size={20} />} 
          label="Total Merchants" 
          value={initialMetrics.totalMerchants} 
          colorClass="blue"
        />
        <SummaryCard 
          icon={<Activity size={20} />} 
          label="Total Transactions" 
          value={initialMetrics.totalTransactions.toLocaleString()} 
          colorClass="teal"
        />
        <SummaryCard 
          icon={<DollarSign size={20} />} 
          label="Total Revenue" 
          value={formatRevenue(initialMetrics.totalRevenue)} 
          colorClass="green"
        />
        <SummaryCard 
          icon={<Clock size={20} />} 
          label="Pending Payments" 
          value={initialMetrics.pendingPayments} 
          colorClass="orange"
        />
        <SummaryCard 
          icon={<Building size={20} />} 
          label="Active Clearing Banks" 
          value={initialMetrics.activeBanks} 
          colorClass="red"
        />
      </div>

      {/* Graph and Routing Modules */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <NetworkHub />
        
        <div className="split-layout">
          <TransferRoute />
          <CurrencyBalancer />
        </div>
      </div>
    </div>
  );
}
