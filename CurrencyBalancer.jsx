import React, { useState, useEffect } from 'react';
import { Coins, RefreshCw, CheckCircle2, Sliders, AlertTriangle, Globe } from 'lucide-react';
import { initialCurrencyReserves } from '../data/mockData';
import { fetchExchangeRates } from '../services/exchangeRateService';

export default function CurrencyBalancer() {
  const [reserves, setReserves] = useState(initialCurrencyReserves);
  const [rebalancingSteps, setRebalancingSteps] = useState([]);
  const [isBalanced, setIsBalanced] = useState(false);

  // 1. useState stores exchange rates (USD is base, others are relative: 1 USD = X Currency)
  const [exchangeRates, setExchangeRates] = useState({
    USD: 1.0,
    EUR: 0.92,
    GBP: 0.78,
    INR: 83.5
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [apiSource, setApiSource] = useState('Local Fallback');

  // 2. useEffect fetches API when component loads
  useEffect(() => {
    async function loadRates() {
      try {
        setLoading(true);
        const rates = await fetchExchangeRates();
        setExchangeRates(rates);
        setApiSource('Frankfurter API');
        setError(null);
      } catch (err) {
        console.warn("Using fallback exchange rates due to error:", err.message);
        setError("API unreachable. Using fallback rates.");
        // 3. Fallback rates prevent app crash (already set as default state)
        setApiSource('Local Fallback (Offline)');
      } finally {
        setLoading(false);
      }
    }
    loadRates();
  }, []);

  // Convert reserves to USD value (Divide reserve by rate: e.g., 80,000 EUR / 0.92 = 86,956 USD)
  const getReserveInUSD = (res) => {
    return res.reserve / exchangeRates[res.currency];
  };

  // Run Greedy Balancing Algorithm
  const runGreedyBalancer = () => {
    // Calculate total value in USD
    let totalUSD = 0;
    reserves.forEach(r => {
      totalUSD += getReserveInUSD(r);
    });

    // Compute current USD values and target USD values
    const currencyData = reserves.map(r => {
      const currentUSD = getReserveInUSD(r);
      const targetUSD = totalUSD * (r.targetPercent / 100);
      const diff = currentUSD - targetUSD; // positive = surplus, negative = deficit
      return {
        ...r,
        currentUSD,
        targetUSD,
        diff
      };
    });

    // Separate surpluses and deficits
    let surpluses = currencyData
      .filter(c => c.diff > 0.01)
      .sort((a, b) => b.diff - a.diff); // Sort largest surplus first
      
    let deficits = currencyData
      .filter(c => c.diff < -0.01)
      .sort((a, b) => a.diff - b.diff); // Sort largest deficit first (most negative)

    const transfers = [];
    let sIdx = 0;
    let dIdx = 0;

    // Greedy matching of surplus and deficit
    while (sIdx < surpluses.length && dIdx < deficits.length) {
      const surplus = surpluses[sIdx];
      const deficit = deficits[dIdx];

      // Amount to transfer (in USD value)
      const transferUSD = Math.min(surplus.diff, Math.abs(deficit.diff));
      
      // Convert transfer amount back to respective local currencies by multiplying by rate
      const sourceAmount = transferUSD * exchangeRates[surplus.currency];
      const targetAmount = transferUSD * exchangeRates[deficit.currency];

      transfers.push({
        from: surplus.currency,
        to: deficit.currency,
        amountFrom: sourceAmount,
        amountTo: targetAmount,
        usdValue: transferUSD
      });

      // Update remaining diffs
      surplus.diff -= transferUSD;
      deficit.diff += transferUSD;

      if (surplus.diff <= 0.01) sIdx++;
      if (Math.abs(deficit.diff) <= 0.01) dIdx++;
    }

    setRebalancingSteps(transfers);

    // Simulate transfer updates on the reserves state after a short delay
    setTimeout(() => {
      const updatedReserves = reserves.map(r => {
        const item = currencyData.find(c => c.currency === r.currency);
        // target reserve amount = target USD * local currency rate
        const newReserve = item.targetUSD * exchangeRates[r.currency];
        return {
          ...r,
          reserve: Math.round(newReserve),
          currentPercent: r.targetPercent
        };
      });
      setReserves(updatedReserves);
      setIsBalanced(true);
    }, 1500);
  };

  const resetReserves = () => {
    setReserves(initialCurrencyReserves);
    setRebalancingSteps([]);
    setIsBalanced(false);
  };

  return (
    <div className="panel-card">
      <div className="panel-header">
        <h3 className="panel-title">
          <Coins size={18} color="#0d9488" />
          Greedy Currency Reserves Balancer
          <span className="dsa-badge greedy">DSA: Greedy Allocation</span>
          <span className="dsa-badge home" style={{ backgroundColor: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0', marginLeft: '6px' }}>Live API</span>
        </h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          {isBalanced ? (
            <button className="btn btn-secondary btn-sm" onClick={resetReserves}>
              Reset Demo
            </button>
          ) : (
            <button 
              className="btn btn-teal btn-sm" 
              onClick={runGreedyBalancer}
              disabled={loading || rebalancingSteps.length > 0}
            >
              <RefreshCw size={14} className={rebalancingSteps.length > 0 && !isBalanced ? 'spin-animation' : ''} style={rebalancingSteps.length > 0 && !isBalanced ? { animation: 'spin 1.5s linear infinite' } : {}} />
              <span>{rebalancingSteps.length > 0 ? "Executing Swaps..." : "Balance Reserves"}</span>
            </button>
          )}
        </div>
      </div>

      <div className="panel-body">
        <p className="page-subtitle" style={{ marginBottom: '12px' }}>
          Monitors multi-currency reserves. Balances currencies to meet corporate targets by matching surpluses to deficits greedily.
        </p>

        {/* API Info Bar */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          backgroundColor: '#f1f5f9', 
          padding: '8px 12px', 
          borderRadius: '8px', 
          fontSize: '0.8rem',
          marginBottom: '16px',
          border: '1px solid #cbd5e1'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#334155' }}>
            <Globe size={14} color="#2563eb" />
            {loading ? (
              <span>Fetching currency rates...</span>
            ) : (
              <span>Live exchange rates loaded from <strong>{apiSource}</strong></span>
            )}
          </div>
          {error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#dc2626', fontWeight: 600 }}>
              <AlertTriangle size={12} />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Display Current Exchange Rates */}
        <div style={{ 
          backgroundColor: '#f8fafc', 
          border: '1px solid #e2e8f0', 
          borderRadius: '8px', 
          padding: '10px 14px', 
          marginBottom: '16px',
          fontSize: '0.85rem'
        }}>
          <strong style={{ color: '#475569', display: 'block', marginBottom: '6px' }}>Base Currency: 1 USD equals:</strong>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)' }}>
            <span>💵 USD: <strong>1.00</strong></span>
            <span>💶 EUR: <strong>{exchangeRates.EUR.toFixed(4)}</strong></span>
            <span>💷 GBP: <strong>{exchangeRates.GBP.toFixed(4)}</strong></span>
            <span>₹ INR: <strong>{exchangeRates.INR.toFixed(2)}</strong></span>
          </div>
        </div>

        <div className="balancer-grid">
          {reserves.map(r => {
            const isTargetMet = Math.abs(r.currentPercent - r.targetPercent) < 0.5;
            
            return (
              <div key={r.currency} className="currency-row">
                <div className="currency-label-box">
                  {r.currency}
                </div>
                
                <div className="bar-container">
                  {/* Current Fill */}
                  <div 
                    className={`bar-fill ${isTargetMet ? 'balanced' : ''}`}
                    style={{ width: `${r.currentPercent * 2.5}%` }}
                  />
                  {/* Target Line marker */}
                  <div 
                    className="bar-fill target-marker"
                    style={{ left: `${r.targetPercent * 2.5}%` }}
                    title={`Target: ${r.targetPercent}%`}
                  />
                </div>
                
                <div className="currency-percent-display">
                  <span style={{ fontWeight: 700, color: '#0f172a' }}>{r.currentPercent}%</span>
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}> (Target: {r.targetPercent}%)</span>
                </div>
                
                <div style={{ width: '130px', textAlign: 'right', fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
                  {r.symbol}{Math.round(r.reserve).toLocaleString()}
                </div>
              </div>
            );
          })}
        </div>

        {/* Steps display */}
        {rebalancingSteps.length > 0 && (
          <div className="balancer-recs">
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sliders size={14} />
              {isBalanced ? "Greedy Balancing Completed" : "Calculating Optimal Rebalancing Transfers..."}
            </h4>
            
            <ul style={{ marginTop: '8px' }}>
              {rebalancingSteps.map((step, idx) => (
                <li key={idx} style={{ listStyleType: 'none', display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 0', borderBottom: '1px solid rgba(13, 148, 136, 0.1)' }}>
                  {isBalanced ? <CheckCircle2 size={14} color="#10b981" /> : <RefreshCw size={12} className="spin-animation" style={{ animation: 'spin 1.5s linear infinite' }} />}
                  <span>
                    Swap <strong>{step.amountFrom.toLocaleString(undefined, {maximumFractionDigits: 0})} {step.from}</strong> 
                    &nbsp;→&nbsp; 
                    <strong>{step.amountTo.toLocaleString(undefined, {maximumFractionDigits: 0})} {step.to}</strong> 
                    &nbsp;(Value: ${step.usdValue.toLocaleString(undefined, {maximumFractionDigits: 0})} USD)
                  </span>
                </li>
              ))}
            </ul>
            
            {isBalanced && (
              <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px', color: '#0f766e', fontWeight: 600, fontSize: '0.85rem' }}>
                <CheckCircle2 size={16} />
                <span>Reserves aligned to targets! Minimum conversion charges incurred.</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
