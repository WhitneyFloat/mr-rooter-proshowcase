import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import DeviceFrame from './components/DeviceFrame';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Calendar from './pages/Calendar';
import Inventory from './pages/Inventory';
import Profile from './pages/Profile';
import JobDetail from './pages/JobDetail';
import './App.css';

// Component to handle background class for status bar logic if needed
const AppWithFrame = () => {
  const location = useLocation();
  const isProfile = location.pathname === '/profile';
  const isInventory = location.pathname === '/inventory';
  const isWhiteHeader = isProfile || isInventory;

  return (
    <div className={isWhiteHeader ? 'dark-status' : 'light-status'}>
      <DeviceFrame>
        <div className="app-main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/job/:id" element={<JobDetail />} />
          </Routes>
        </div>
        <Navigation />
      </DeviceFrame>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppWithFrame />
    </Router>
  );
}

export default App;
