import React from 'react';
import MerchantTable from '../components/MerchantTable';
import VendorRanking from '../components/VendorRanking';

export default function Merchants() {
  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Merchant & Vendor Management</h2>
        <p className="page-subtitle">
          Monitor merchant sales ledgers and priority vendor payouts.
        </p>
      </div>

      <div className="split-layout" style={{ gridTemplateColumns: '7fr 5fr' }}>
        <MerchantTable />
        <VendorRanking />
      </div>
    </div>
  );
}
