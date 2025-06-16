import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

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
    <div className="auth-container">
      <div className="auth-card">
        <h2>লগইন করুন</h2>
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
          
          <button type="submit" className="auth-button">লগইন</button>
        </form>
        
        <p className="auth-link">
          একাউন্ট নেই? <Link to="/register">নতুন একাউন্ট খুলুন</Link>
        </p>
      </div>
    </div>
  );
}