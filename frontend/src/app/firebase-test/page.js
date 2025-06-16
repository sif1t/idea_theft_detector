'use client';

import { useEffect } from 'react';
import { app } from '../../firebase/firebaseClient';

export default function FirebaseTest() {
  useEffect(() => {
    console.log('Firebase app initialized:', app);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Firebase Integration Test</h1>
      <p>Check the browser console to see if Firebase was initialized successfully.</p>
    </div>
  );
}
