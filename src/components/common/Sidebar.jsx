import React, { useState } from 'react';

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState('dashboard');
  
  const menuItems = [
    { id: 'dashboard', icon: 'fas fa-chart-bar', label: 'Dashboard' },
    { id: 'users', icon: 'fas fa-users', label: 'Users' },
    { id: 'orders', icon: 'fas fa-shopping-cart', label: 'Orders' },
    { id: 'products', icon: 'fas fa-box', label: 'Products' },
    { id: 'analytics', icon: 'fas fa-chart-line', label: 'Analytics' },
    { id: 'messages', icon: 'fas fa-comments', label: 'Messages' },
    { id: 'settings', icon: 'fas fa-cog', label: 'Settings' },
  ];

  const handleItemClick = (itemId) => {
    setActiveItem(itemId);
    // In a real app, you would navigate to the route here
    console.log(`Navigating to ${itemId}`);
  };

  return (
    <aside className="sidebar">
      <div className="logo">
        <i className="fas fa-chart-pie"></i>
        <h2>Dashboard</h2>
      </div>
      
      <nav className="sidebar-nav">
        <ul className="nav-links">
          {menuItems.map(item => (
            <li 
              key={item.id} 
              className={activeItem === item.id ? 'active' : ''}
              onClick={() => handleItemClick(item.id)}
              role="menuitem"
            >
              <button className="nav-link-button">
                <i className={item.icon}></i>
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
        
        <div className="sidebar-footer">
          <div className="upgrade-card">
            <i className="fas fa-rocket"></i>
            <h4>Upgrade to Pro</h4>
            <p>Get access to all features</p>
            <button 
              className="upgrade-btn"
              onClick={() => console.log('Upgrade clicked')}
            >
              Upgrade Now
            </button>
          </div>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;