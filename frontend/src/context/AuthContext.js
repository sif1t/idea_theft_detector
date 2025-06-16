"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
// Import from firebaseClient instead
import { auth } from '../firebase/firebaseClient';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign up with email and password
  const signup = async (email, password, displayName) => {
    try {
      const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth');
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      // Update the display name
      await updateProfile(userCredential.user, {
        displayName: displayName
      });
      return userCredential.user;
    } catch (error) {
      throw error;
    }
  };

  // Sign in with email and password
  const login = async (email, password) => {
    const { signInWithEmailAndPassword } = await import('firebase/auth');
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Sign out
  const logout = async () => {
    const { signOut } = await import('firebase/auth');
    return signOut(auth);
  };

  // Reset password
  const resetPassword = async (email) => {
    const { sendPasswordResetEmail } = await import('firebase/auth');
    return sendPasswordResetEmail(auth, email);
  };

  // Update user profile
  const updateUserProfile = async (updates) => {
    const { updateProfile } = await import('firebase/auth');
    return updateProfile(auth.currentUser, updates);
  };

  // Listen for auth state changes
  useEffect(() => {
    const setupAuthListener = async () => {
      const { onAuthStateChanged } = await import('firebase/auth');
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        setCurrentUser(user);
        setLoading(false);
      });

      return () => unsubscribe();
    };

    setupAuthListener();
  }, []);

  const value = {
    currentUser,
    signup,
    login,
    logout,
    resetPassword,
    updateUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
