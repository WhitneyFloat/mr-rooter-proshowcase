import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';
import './DeviceFrame.css';

const DeviceFrame = ({ children }) => {
  return (
    <div className="device-container">
      <div className="device-bezel">
        <div className="device-screen">
          <div className="status-bar">
            <span className="time">9:41 AM</span>
            <div className="status-icons">
              <Signal size={14} />
              <Wifi size={14} />
              <Battery size={14} />
            </div>
          </div>
          <div className="app-content">
            {children}
          </div>
        </div>
        <div className="home-indicator"></div>
      </div>
    </div>
  );
};

export default DeviceFrame;
