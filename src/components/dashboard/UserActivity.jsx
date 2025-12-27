import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const UserActivity = () => {
  const userData = {
    labels: ['Active Users', 'New Users', 'Returning Users', 'Inactive Users'],
    datasets: [
      {
        data: [45, 25, 20, 10],
        backgroundColor: [
          '#4361ee',
          '#4cc9f0',
          '#f72585',
          '#e9ecef'
        ],
        borderColor: [
          '#4361ee',
          '#4cc9f0',
          '#f72585',
          '#e9ecef'
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
      title: {
        display: true,
        text: 'User Distribution',
        font: {
          size: 16
        }
      }
    },
  };

  return (
    <div className="user-activity">
      <Doughnut data={userData} options={options} />
      <div className="user-stats">
        <div className="stat-item">
          <div className="stat-label">Active Sessions</div>
          <div className="stat-value">1,248</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Avg. Session</div>
          <div className="stat-value">4m 32s</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Bounce Rate</div>
          <div className="stat-value">24.5%</div>
        </div>
      </div>
    </div>
  );
};

export default UserActivity;