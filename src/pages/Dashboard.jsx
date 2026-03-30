import React, { useState } from 'react';
import { Bell, MapPin, CheckCircle, Clock, Truck, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [isNavigating, setIsNavigating] = useState(false);

  const handleNavigate = () => {
    setIsNavigating(true);
    setTimeout(() => setIsNavigating(false), 2500);
  };

  return (
    <div className="dashboard-page animate-fade-in">
      {isNavigating && (
        <div className="navigating-overlay">
          <div className="nav-pulse">
            <MapPin size={48} color="white" />
          </div>
          <h2>Navigating...</h2>
          <p>Sarah Miller • 123 Main St</p>
          <button className="cancel-nav" onClick={() => setIsNavigating(false)}>Cancel</button>
        </div>
      )}

      <header className="brand-header">
        <div className="header-top-spacer"></div>
        <div className="brand-header-content">
          <img src="/assets/mr-rooter-header-logo.png" alt="Mr. Rooter logo" className="logo" />
          <div className="header-icons">
             <div className="notification-wrapper">
               <Bell size={26} color="white" />
               <div className="notif-dot"></div>
             </div>
          </div>
        </div>
      </header>

      <div className="container">
        {/* Next Scheduled Job Section */}
        <section className="next-job-section">
          <div className="next-job-header">
            <h3>Next Scheduled Job</h3>
          </div>
          <div className="card job-card" onClick={() => navigate('/job/45892')}>
            <div className="job-details">
              <div className="job-row">
                <span className="job-label">Job ID:</span>
                <span className="job-value">#45892</span>
              </div>
              <div className="job-row">
                <span className="job-label">Customer:</span>
                <span className="job-value">Sarah Miller</span>
              </div>
              <div className="job-row address-row">
                <span className="job-label">Address:</span>
                <span className="job-value">123 Main St, San Francisco, CA</span>
              </div>
            </div>
            <button className="navigate-btn" onClick={handleNavigate}>
              <span>Navigate</span>
              <ChevronRight size={20} strokeWidth={3} />
            </button>
          </div>
        </section>

        {/* Metrics Grid */}
        <section className="metrics-grid">
          <div className="card metric-card">
            <div className="metric-icon-wrapper">
              <CheckCircle size={32} color="#666" />
            </div>
            <p className="metric-title">Jobs Completed Today</p>
            <p className="metric-stat">2</p>
          </div>
          <div className="card metric-card">
            <div className="metric-icon-wrapper">
              <Clock size={32} color="#666" />
            </div>
            <p className="metric-title">Active Work Orders</p>
            <p className="metric-stat">1</p>
          </div>
          <div className="card metric-card">
             <div className="metric-icon-wrapper">
              <Clock size={32} color="#666" />
            </div>
            <p className="metric-title">Hours Logged</p>
            <p className="metric-stat">3.5 hrs</p>
          </div>
          <div className="card metric-card">
            <div className="metric-icon-wrapper">
              <Truck size={32} color="#666" />
            </div>
            <p className="metric-title">Drive Time</p>
            <p className="metric-stat">1.2 hrs</p>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="recent-activity">
          <h3 className="section-header">Recent Activity</h3>
          <div className="activity-card card">
            <div className="activity-item">
              <p className="activity-text">Invoice #10234 - Clogged Drain</p>
              <span className="badge badge-blue">Completed</span>
            </div>
            <div className="activity-item">
              <p className="activity-text">Job #45890 - Water Heater Repair</p>
              <span className="badge badge-red">Invoice Sent</span>
            </div>
            <div className="activity-item">
              <p className="activity-text">Quote #Q-0987 - Pipe Replacement</p>
              <span className="badge badge-blue">Completed</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
