import { createContext, useState, useEffect, useContext } from 'react';
import { auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from '../firebase/firebaseClient';

// Authentication Context তৈরি করা
const AuthContext = createContext();

// Custom hook সহজে auth context ব্যবহার করার জন্য
export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  // রেজিস্ট্রেশন ফাংশন
  async function register(email, password) {
    setAuthError('');
    try {
      return await createUserWithEmailAndPassword(auth, email, password);
    } catch (error) {
      setAuthError(error.message);
      return null;
    }
  }

  // লগইন ফাংশন
  async function login(email, password) {
    setAuthError('');
    try {
      return await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      setAuthError(error.message);
      return null;
    }
  }

  // লগআউট ফাংশন
  async function logout() {
    setAuthError('');
    try {
      return await signOut(auth);
    } catch (error) {
      setAuthError(error.message);
    }
  }

  // Authentication state পরিবর্তন মনিটর করা
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    
    // Cleanup function
    return unsubscribe;
  }, []);

  // কনটেক্সট ভ্যালু যা প্রদান করা হবে
  const value = {
    currentUser,
    authError,
    register,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}