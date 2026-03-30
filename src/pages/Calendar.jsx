import React from 'react';
import { ChevronDown, ChevronRight, Clock, MapPin, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Calendar.css';

const Calendar = () => {
  const navigate = useNavigate();
  const days = [
    { name: 'SUN', date: 4 },
    { name: 'MON', date: 5 },
    { name: 'TUE', date: 6 },
    { name: 'WED', date: 7, active: true },
    { name: 'THU', date: 8 },
    { name: 'FRI', date: 9 },
    { name: 'SAT', date: 10 },
  ];

  const hours = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  return (
    <div className="calendar-page animate-fade-in">
      <header className="calendar-top-bar">
        <img src="/assets/mr-rooter-header-logo.png" alt="Mr. Rooter logo" className="logo-tiny" />
        <div className="calendar-month">
          <h2>August 2026</h2>
          <ChevronDown size={20} color="#333" strokeWidth={2.5} />
        </div>
        <div style={{ width: 32 }}></div>
      </header>

      <div className="week-strip">
        {days.map((day) => (
          <div key={day.date} className={`day-column ${day.active ? 'is-active' : ''}`}>
            <span className="day-abbr">{day.name}</span>
            <span className="day-number">{day.date}</span>
          </div>
        ))}
      </div>

      <div className="time-grid">
        {hours.map((hour) => (
          <div key={hour} className="time-row">
            <span className="time-label">{hour}</span>
            <div className="time-divider"></div>
          </div>
        ))}

        {/* Job Card 1 - Blue */}
        <div className="job-card-calendar blue-job" style={{ top: '80px', height: '150px' }} onClick={() => navigate('/job/45892')}>
          <div className="job-card-inner">
            <div className="job-card-top">
              <div className="job-avatar-wrapper">
                <img src="https://ui-avatars.com/api/?name=Jane+Doe&background=0054A4&color=fff" alt="Jane Doe" className="job-avatar" />
              </div>
              <div className="job-card-main">
                <h4 className="job-card-title">Residential Drain Cleaning</h4>
                <p className="job-card-subtitle">Jane Doe</p>
                <p className="job-card-addr">123 Main St, San Francisco</p>
                <div className="payout-row">
                   <span>Est. Payout: <strong>$150</strong></span>
                </div>
              </div>
              <ChevronRight className="job-chevron" size={24} />
            </div>
          </div>
        </div>

        {/* Job Card 2 - Red */}
        <div className="job-card-calendar red-job" style={{ top: '350px', height: '180px' }} onClick={() => navigate('/job/45890')}>
          <div className="job-card-inner">
             <div className="job-card-top">
              <div className="job-avatar-wrapper">
                <img src="https://ui-avatars.com/api/?name=John+Doe&background=DA251D&color=fff" alt="ACME" className="job-avatar" />
              </div>
              <div className="job-card-main">
                <h4 className="job-card-title">Commercial Pipe Inspection</h4>
                <p className="job-card-subtitle">ACME Corp.</p>
                <p className="job-card-addr">456 Tech Park, San Francisco</p>
                <div className="payout-row">
                   <span>Est. Payout: <strong>$300</strong></span>
                </div>
              </div>
              <ChevronRight className="job-chevron" size={24} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
