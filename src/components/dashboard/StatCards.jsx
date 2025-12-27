import React from 'react';
import Card from '../common/Card';

const StatCards = () => {
  const stats = [
    {
      id: 1,
      icon: 'fas fa-users',
      title: 'Total Users',
      value: '12,584',
      change: 12.5,
      type: 'users'
    },
    {
      id: 2,
      icon: 'fas fa-dollar-sign',
      title: 'Total Revenue',
      value: '$46,591',
      change: 8.2,
      type: 'revenue'
    },
    {
      id: 3,
      icon: 'fas fa-shopping-cart',
      title: 'Total Orders',
      value: '1,258',
      change: -2.1,
      type: 'orders'
    },
    {
      id: 4,
      icon: 'fas fa-chart-line',
      title: 'Conversion Rate',
      value: '3.12%',
      change: 5.7,
      type: 'conversion'
    }
  ];

  return (
    <div className="cards-grid">
      {stats.map(stat => (
        <Card
          key={stat.id}
          icon={stat.icon}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          type={stat.type}
        />
      ))}
    </div>
  );
};

export default StatCards;