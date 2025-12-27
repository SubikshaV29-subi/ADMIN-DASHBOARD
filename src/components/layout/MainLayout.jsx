import React from 'react';
import Header from '../common/Header';
import Sidebar from '../common/Sidebar';
import '../../styles/components.css';

const MainLayout = ({ children }) => {
  // Removed unused sidebarOpen state since we're not implementing mobile toggle in this version

  const handlePrivacyClick = () => {
    console.log('Privacy Policy clicked');
    // In a real app, navigate to privacy policy page
  };

  const handleTermsClick = () => {
    console.log('Terms of Service clicked');
    // In a real app, navigate to terms page
  };

  const handleHelpClick = () => {
    console.log('Help Center clicked');
    // In a real app, navigate to help center
  };

  return (
    <div className="app-container">
      <Sidebar />
      
      <div className="main-content">
        <Header />
        <main>
          {children}
        </main>
        
        <footer className="footer">
          <p>© 2023 Admin Dashboard. All rights reserved.</p>
          <div className="footer-links">
            <button 
              className="footer-link-button"
              onClick={handlePrivacyClick}
            >
              Privacy Policy
            </button>
            <button 
              className="footer-link-button"
              onClick={handleTermsClick}
            >
              Terms of Service
            </button>
            <button 
              className="footer-link-button"
              onClick={handleHelpClick}
            >
              Help Center
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;