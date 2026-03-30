import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, User, Phone, CheckCircle, Clock } from 'lucide-react';
import './JobDetail.css';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('Pending');

  const handleStartJob = () => {
    setStatus('In Progress');
  };

  const handleComplete = () => {
    setStatus('Completed');
    setTimeout(() => navigate('/'), 2000);
  };

  return (
    <div className="job-detail-page animate-fade-in darken-status">
      <header className="job-nav-bar">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ChevronLeft size={28} color="var(--primary-blue)" strokeWidth={2.5} />
        </button>
        <h2>Job Details {id}</h2>
        <div style={{ width: 28 }}></div>
      </header>

      <div className="container">
        <div className="card-no-padding job-summary">
           <div className="job-header">
             <div className="job-id-pill">#{id || '45892'}</div>
             <div className={`status-pill ${status.toLowerCase().replace(' ', '-')}`}>
               {status}
             </div>
           </div>
           <div className="job-main-info">
             <h1>Residential Drain Cleaning</h1>
             <p className="job-time">Wednesday, Aug 7 • 9:00 AM - 11:30 AM</p>
           </div>
        </div>

        <section className="detail-section">
           <h3 className="section-title">Customer Contact</h3>
           <div className="card customer-info">
             <div className="info-row">
               <User size={20} color="var(--primary-blue)" />
               <div>
                  <p className="row-label">Customer Name</p>
                  <p className="row-value">Sarah Miller</p>
               </div>
             </div>
             <div className="info-row">
               <Phone size={20} color="var(--primary-blue)" />
               <div>
                  <p className="row-label">Phone Number</p>
                  <p className="row-value">(415) 555-0123</p>
               </div>
             </div>
             <div className="info-row">
               <MapPin size={20} color="var(--primary-blue)" />
               <div>
                  <p className="row-label">Service Address</p>
                  <p className="row-value">123 Main St, San Francisco, CA</p>
               </div>
             </div>
           </div>
        </section>

        <section className="detail-section">
          <h3 className="section-title">Job Description</h3>
          <div className="card description-card">
            <p>Customer reports a recurring clog in the kitchen drain. Possible grease buildup. Requires hydro-jetting or mechanical snake service.</p>
          </div>
        </section>

        <div className="detail-actions">
          {status === 'Pending' && (
            <button className="primary-btn job-action-btn" onClick={handleStartJob}>
               <Clock size={20} />
               Start Job / Check-In
            </button>
          )}
          {status === 'In Progress' && (
            <button className="success-btn job-action-btn" onClick={handleComplete}>
               <CheckCircle size={20} />
               Complete & Mark Finished
            </button>
          )}
          {status === 'Completed' && (
            <div className="completed-msg">
               <CheckCircle size={48} color="var(--success)" />
               <h3>Job Finished!</h3>
               <p>Taking you back to Dashboard...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
