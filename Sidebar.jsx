import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, CreditCard, Layers } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Layers size={24} color="#14b8a6" />
        <h1>Pay<span>Net</span></h1>
      </div>

      <ul className="sidebar-menu">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            end
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/merchant"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Users size={18} />
            <span>Merchants</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/transactions"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <CreditCard size={18} />
            <span>Transactions</span>
          </NavLink>
        </li>
      </ul>

      <div className="sidebar-footer">
        <p style={{ fontWeight: 600, color: '#fff', marginBottom: '2px' }}>B.Tech CSE Project</p>
        <p>DSA Case Study #7</p>
      </div>
    </aside>
  );
}
