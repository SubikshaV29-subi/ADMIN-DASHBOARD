import React from 'react';

const Card = ({ icon, title, value, change, type, iconClass }) => {
  const getIconClass = () => {
    switch(type) {
      case 'users': return 'users';
      case 'revenue': return 'revenue';
      case 'orders': return 'orders';
      case 'conversion': return 'conversion';
      default: return 'users';
    }
  };

  return (
    <div className="stat-card">
      <div className={`card-icon ${getIconClass()}`}>
        <i className={icon}></i>
      </div>
      <div className="card-content">
        <h3>{title}</h3>
        <h2>{value}</h2>
        <p className={change >= 0 ? 'positive' : 'negative'}>
          {change >= 0 ? '+' : ''}{change}% from last month
        </p>
      </div>
    </div>
  );
};

export default Card;