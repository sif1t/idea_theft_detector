import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { useAuth } from './auth/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

// লগইন অবস্থা চেক করে রিডাইরেক্ট করার কম্পোনেন্ট
function HomeRedirect() {
  const { currentUser } = useAuth();
  return currentUser ? <Navigate to="/dashboard" /> : <Navigate to="/login" />;
}

function AppRoutes() {
  return (
    <Routes>
      {/* হোম পেইজে গেলে লগইন স্টেট অনুযায়ী রিডাইরেক্ট করা */}
      <Route path="/" element={<HomeRedirect />} />
      
      {/* পাবলিক রাউটস */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* প্রটেক্টেড রাউটস - শুধুমাত্র লগইন করা ইউজার এক্সেস করতে পারবে */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      
      {/* অন্যান্য প্রটেক্টেড রাউটস এখানে যোগ করুন */}
      
      {/* অজানা পাথ হোমে রিডাইরেক্ট করা */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}