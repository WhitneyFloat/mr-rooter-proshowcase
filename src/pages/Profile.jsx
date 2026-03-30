import React from 'react';
import { ChevronLeft, ChevronRight, BadgeCheck, Clock, Shield, HelpCircle } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const stats = [
    { label: 'Total Jobs Done', value: '520' },
    { label: 'Average Rating', value: '4.9', sub: '(5 stars)' },
    { label: 'Years with Company', value: '3' },
  ];

  const menuItems = [
    { icon: <BadgeCheck size={24} />, label: 'My Payouts & Earnings' },
    { icon: <Clock size={24} />, label: 'Vehicle Maintenance' },
    { icon: <Shield size={24} />, label: 'Safety Guidelines' },
    { icon: <HelpCircle size={24} />, label: 'Help' },
  ];

  return (
    <div className="profile-page animate-fade-in darken-status">
      <header className="profile-nav-bar">
        <ChevronLeft size={28} color="var(--primary-blue)" strokeWidth={3} />
        <h2>Profile & Settings</h2>
        <div style={{ width: 28 }}></div>
      </header>

      <div className="profile-hero-section">
        <div className="profile-image-wrap">
          <img 
            src="/assets/mr_rooter_tech_final.jpg" 
            alt="Technician Profile" 
          />
        </div>
        <h1 className="name-title">John Smith</h1>
        <p className="id-subtitle">ID: RT12345</p>
        <span className="badge-pill">Senior Technician</span>
      </div>

      <div className="profile-stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-col">
            <h3 className="stat-num">{stat.value}</h3>
            <p className="stat-info">{stat.label}</p>
            {stat.sub && <p className="stat-tiny">{stat.sub}</p>}
          </div>
        ))}
      </div>

      <div className="profile-menu-container">
        {menuItems.map((item, i) => (
          <div key={i} className="profile-menu-row">
            <div className="menu-icon-box">{item.icon}</div>
            <span className="menu-text">{item.label}</span>
            <ChevronRight size={22} color="#ccc" />
          </div>
        ))}
      </div>

      <div className="profile-logout-wrap">
        <button className="full-red-btn">
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Profile;
