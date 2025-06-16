import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <p>© {currentYear} ভাবনা চুরি শনাক্তকারী - All Rights Reserved</p>
      </div>
    </footer>
  );
}