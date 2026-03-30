import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Calendar, Package, User } from 'lucide-react';
import './Navigation.css';

const Navigation = () => {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <LayoutDashboard size={24} />
        <span>Dashboard</span>
      </NavLink>
      <NavLink to="/calendar" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <Calendar size={24} />
        <span>Calendar</span>
      </NavLink>
      <NavLink to="/inventory" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <Package size={24} />
        <span>Inventory</span>
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <User size={24} />
        <span>Profile</span>
      </NavLink>
    </nav>
  );
};

export default Navigation;
