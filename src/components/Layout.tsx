import React from 'react';
import Navbar from './Navbar';
import './Layout.css';

const Layout: React.FC<any> = ({ children }) => {
  return (
    <div className="layout">
      <Navbar />
      <main className="main">
        {children}
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 LUXESTORE. Built with passion for excellence.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
