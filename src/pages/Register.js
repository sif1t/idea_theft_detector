import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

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
    <div className="auth-container">
      <div className="auth-card">
        <h2>নতুন একাউন্ট তৈরি করুন</h2>
        {authError && <p className="auth-error">{authError}</p>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>ইমেইল:</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          
          <div className="form-group">
            <label>পাসওয়ার্ড:</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          
          <div className="form-group">
            <label>পাসওয়ার্ড নিশ্চিত করুন:</label>
            <input 
              type="password" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
              required 
            />
            {passwordError && <p className="form-error">{passwordError}</p>}
          </div>
          
          <button type="submit" className="auth-button">রেজিস্টার</button>
        </form>
        
        <p className="auth-link">
          ইতিমধ্যে একাউন্ট আছে? <Link to="/login">লগইন করুন</Link>
        </p>
      </div>
    </div>
  );
}