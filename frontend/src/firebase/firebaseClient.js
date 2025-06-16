'use client'

import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD-t9LCdYe_aX1sByTLraCi3aXdBS-07PE",
  authDomain: "ecommerce-76e17.firebaseapp.com",
  projectId: "ecommerce-76e17",
  storageBucket: "ecommerce-76e17.firebasestorage.app",
  messagingSenderId: "677359302048",
  appId: "1:677359302048:web:c6d6dc99ac8b3549a7e0c5"
};  

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
const auth = getAuth(app)

export { app, auth }
export default app
