import React, { useState } from 'react';
import { Award, Plus, Sparkles } from 'lucide-react';
import { vendorPayoutData } from '../data/mockData';

export default function VendorRanking() {
  const [vendors, setVendors] = useState(vendorPayoutData);

  // Sorting descending mimics a Max-Heap extraction / Priority Queue order
  const sortedVendors = [...vendors].sort((a, b) => b.payoutVolume - a.payoutVolume);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  // Simulate inserting a new element into the Max-Heap
  const handleAddVolume = () => {
    const names = ["Adyen Global", "Checkout.com", "Braintree", "Square API", "Worldpay", "Stripe Connect"];
    const categories = ["Card Processor", "Mobile Wallet", "Bank Transfer", "POS Provider"];
    
    // Choose random vendor
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    
    // Increase random amount (e.g. 50k - 200k) or create a new vendor
    const existingIndex = vendors.findIndex(v => v.name === randomName);

    if (existingIndex > -1) {
      // Update volume
      setVendors(prev => prev.map((v, idx) => 
        idx === existingIndex 
          ? { ...v, payoutVolume: v.payoutVolume + Math.floor(Math.random() * 80000) + 40000 }
          : v
      ));
    } else {
      // Insert new vendor (heap insert)
      setVendors(prev => [
        ...prev, 
        { 
          id: `VND-${Math.floor(10 + Math.random() * 90)}`, 
          name: randomName, 
          payoutVolume: Math.floor(Math.random() * 250000) + 150000,
          category: randomCategory 
        }
      ]);
    }
  };

  return (
    <div className="panel-card">
      <div className="panel-header">
        <h3 className="panel-title">
          <Award size={18} color="#7e22ce" />
          Vendor Payout Ranking
          <span className="dsa-badge heap">DSA: Max-Heap / Priority Queue</span>
        </h3>
        <button 
          className="btn btn-secondary btn-sm"
          onClick={handleAddVolume}
          style={{ display: 'flex', alignItems: 'center' }}
        >
          <Plus size={14} />
          <span>Inject Volume</span>
        </button>
      </div>

      <div className="panel-body">
        <p className="page-subtitle" style={{ marginBottom: '16px' }}>
          Vendors sorted dynamically by volume. Injecting volume recalculates the priority queue ordering.
        </p>

        <div className="ranking-list">
          {sortedVendors.map((vendor, index) => {
            const rank = index + 1;
            const isWinner = rank === 1;
            
            return (
              <div 
                key={vendor.id} 
                className={`ranking-card ${isWinner ? 'rank-1' : ''}`}
              >
                <div className="ranking-number">{rank}</div>
                
                <div className="ranking-info">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="ranking-name">{vendor.name}</span>
                    {isWinner && (
                      <span className="winner-badge">
                        <Sparkles size={10} style={{ display: 'inline-block', marginRight: '2px', verticalAlign: 'middle' }} />
                        Top Performer
                      </span>
                    )}
                  </div>
                  <span className="ranking-category">{vendor.category} (ID: {vendor.id})</span>
                </div>
                
                <div className="ranking-volume">
                  {formatCurrency(vendor.payoutVolume)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
