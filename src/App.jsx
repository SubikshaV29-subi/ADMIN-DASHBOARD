import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import MainLayout from './components/layout/MainLayout';
import StatCards from './components/dashboard/StatCards';
import Charts from './components/dashboard/Charts';
import RecentActivity from './components/dashboard/RecentActivity';
import UserActivity from './components/dashboard/UserActivity';

function App() {
  return (
    <ThemeProvider>
      <MainLayout>
        <div className="dashboard-content">
          <div className="dashboard-header">
            <h1>Dashboard Overview</h1>
            <p>Welcome back! Here's what's happening with your platform today.</p>
          </div>
          
          <StatCards />
          
          <div className="charts-grid">
            <div className="chart-container large">
              <Charts />
            </div>
            <div className="chart-container medium">
              <UserActivity />
            </div>
          </div>
          
          <div className="recent-activity-container">
            <RecentActivity />
          </div>
        </div>
      </MainLayout>
    </ThemeProvider>
  );
}

export default App;