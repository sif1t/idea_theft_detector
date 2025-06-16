import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Header() {
  const { currentUser } = useAuth();
  
  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">
            <h1>ভাবনা চুরি শনাক্তকারী</h1>
          </Link>
        </div>
        
        {/* লগইন পেজে হেডারে কোন নেভিগেশন মেনু দেখাবেন না, তাই এখানে শুধু লোগো রাখা হল */}
      </div>
    </header>
  );
}