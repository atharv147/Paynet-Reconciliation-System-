import React, { useState } from 'react';
import { Search, ArrowUpDown, TrendingUp } from 'lucide-react';
import { initialMerchants } from '../data/mockData';

export default function MerchantTable() {
  const [merchants, setMerchants] = useState(initialMerchants);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name'); // 'name', 'inventory', 'balance'
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' or 'desc'

  // Search filter
  const filteredMerchants = merchants.filter(merchant => 
    merchant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sorting logic
  const sortedMerchants = [...filteredMerchants].sort((a, b) => {
    let comparison = 0;
    if (sortBy === 'name') {
      comparison = a.name.localeCompare(b.name);
    } else if (sortBy === 'inventory') {
      comparison = a.inventoryCount - b.inventoryCount;
    } else if (sortBy === 'balance') {
      comparison = a.salesBalance - b.salesBalance;
    }
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  return (
    <div className="panel-card">
      <div className="panel-header">
        <h3 className="panel-title">
          <TrendingUp size={18} color="#2563eb" />
          Merchant Sales List
          <span className="dsa-badge home">DSA: Array & Operations</span>
        </h3>
        <p className="page-subtitle" style={{ margin: 0 }}>List of registered active clearing merchants</p>
      </div>
      <div className="panel-body">
        {/* Filter Bar */}
        <div className="filter-bar">
          <div className="search-input-wrapper">
            <Search size={18} />
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search merchants by name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 500 }}>Sort By:</span>
            <select 
              className="sort-select" 
              value={sortBy} 
              onChange={(e) => handleSort(e.target.value)}
            >
              <option value="name">Name</option>
              <option value="inventory">Inventory Count</option>
              <option value="balance">Sales Balance</option>
            </select>
            <button 
              className="btn btn-secondary btn-sm"
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              style={{ display: 'flex', alignItems: 'center', height: '40px' }}
            >
              <ArrowUpDown size={14} />
              <span style={{ marginLeft: '4px', textTransform: 'uppercase', fontSize: '0.75rem' }}>{sortOrder}</span>
            </button>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="table-responsive">
          <table className="table-custom">
            <thead>
              <tr>
                <th style={{ cursor: 'pointer' }} onClick={() => handleSort('name')}>
                  Merchant Name {sortBy === 'name' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
                <th style={{ cursor: 'pointer', textAlign: 'right' }} onClick={() => handleSort('inventory')}>
                  Inventory Count {sortBy === 'inventory' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
                <th style={{ cursor: 'pointer', textAlign: 'right' }} onClick={() => handleSort('balance')}>
                  Sales Balance {sortBy === 'balance' && (sortOrder === 'asc' ? '▲' : '▼')}
                </th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {sortedMerchants.length > 0 ? (
                sortedMerchants.map((merchant) => (
                  <tr key={merchant.id}>
                    <td style={{ fontWeight: 600, color: '#0f172a' }}>{merchant.name}</td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{merchant.inventoryCount} items</td>
                    <td style={{ textAlign: 'right', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                      {formatCurrency(merchant.salesBalance)}
                    </td>
                    <td>
                      <span className={`badge ${merchant.status.toLowerCase()}`}>
                        {merchant.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', color: '#64748b', fontStyle: 'italic', padding: '30px' }}>
                    No merchants found matching "{searchTerm}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
