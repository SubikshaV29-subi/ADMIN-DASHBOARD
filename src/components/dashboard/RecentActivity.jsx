import React from 'react';

const RecentActivity = () => {
  const activities = [
    { id: 1, user: 'John Smith', action: 'placed an order', target: 'iPhone 13 Pro', time: '2 min ago', status: 'completed' },
    { id: 2, user: 'Sarah Johnson', action: 'subscribed to', target: 'Premium Plan', time: '15 min ago', status: 'completed' },
    { id: 3, user: 'Michael Chen', action: 'requested a', target: 'refund', time: '1 hour ago', status: 'pending' },
    { id: 4, user: 'Emma Wilson', action: 'updated profile', target: 'information', time: '3 hours ago', status: 'completed' },
    { id: 5, user: 'David Brown', action: 'cancelled', target: 'Order #4562', time: '5 hours ago', status: 'completed' },
    { id: 6, user: 'Lisa Taylor', action: 'left a', target: '5-star review', time: '1 day ago', status: 'completed' },
    { id: 7, user: 'Robert Garcia', action: 'contacted', target: 'support', time: '2 days ago', status: 'processing' },
  ];

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="recent-activity">
      <div className="section-header">
        <h3>Recent Activity</h3>
        <button className="view-all">View All</button>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>User</th>
            <th>Activity</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {activities.map(activity => (
            <tr key={activity.id}>
              <td>
                <div className="user-info">
                  <div className="user-avatar">
                    {getInitials(activity.user)}
                  </div>
                  <div>
                    <div className="user-name">{activity.user}</div>
                  </div>
                </div>
              </td>
              <td>
                {activity.action} <strong>{activity.target}</strong>
              </td>
              <td>{activity.time}</td>
              <td>
                <span className={`status ${activity.status}`}>
                  {activity.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentActivity;