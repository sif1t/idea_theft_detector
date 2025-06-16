import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const { register, authError } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setPasswordError('পাসওয়ার্ড মিলছে না');
      return;
    }
    
    setPasswordError('');
    const result = await register(email, password);
    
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
          
          <h2>রেজিস্টার করুন</h2>
          {authError && <p className="auth-error">{authError}</p>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>ইমেইল</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="আপনার ইমেইল লিখুন"
                required 
              />
            </div>
            
            <div className="form-group">
              <label>পাসওয়ার্ড</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="পাসওয়ার্ড লিখুন"
                required 
              />
            </div>
            
            <div className="form-group">
              <label>পাসওয়ার্ড নিশ্চিত করুন</label>
              <input 
                type="password" 
                value={confirmPassword} 
                onChange={(e) => setConfirmPassword(e.target.value)} 
                placeholder="পাসওয়ার্ড আবার লিখুন"
                required 
              />
              {passwordError && <p className="form-error">{passwordError}</p>}
            </div>
            
            <button type="submit" className="auth-button">রেজিস্টার করুন</button>
          </form>
          
          <p className="login-link">
            <Link to="/login">লগইন করুন</Link>
          </p>
        </div>
      </div>
      
      {/* ফুটার দেখানো হচ্ছে */}
      <Footer />
    </div>
  );
}