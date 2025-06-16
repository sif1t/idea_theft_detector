import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, authError } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="auth-page">
      {/* হেডার দেখানো হচ্ছে */}
      <Header />
      
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-icon">
            <img src="/lock-icon.svg" alt="লক আইকন" />
          </div>
          
          <h2>লগইন করুন</h2>
          {authError && <p className="auth-error">{authError}</p>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>ইমেইল</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="01306842102"
                required 
              />
            </div>
            
            <div className="form-group password-group">
              <label>পাসওয়ার্ড</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="••••••••••••"
                required 
              />
              <div className="forgot-password">
                <Link to="/forgot-password">পাসওয়ার্ড ভুলে গেছেন?</Link>
              </div>
            </div>
            
            <button type="submit" className="auth-button">লগইন করুন</button>
          </form>
          
          <p className="register-link">
            <Link to="/register">রেজিস্টার করুন</Link>
          </p>
        </div>
      </div>
      
      {/* ফুটার দেখানো হচ্ছে */}
      <Footer />
    </div>
  );
}