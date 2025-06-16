import { Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  
  // যদি ইউজার লগইন না থাকে, তাহলে লগইন পেইজে রিডাইরেক্ট করা
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}