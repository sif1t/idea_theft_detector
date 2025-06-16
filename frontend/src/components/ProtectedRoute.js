"use client";

import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function ProtectedRoute({ children }) {
    const { currentUser } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!currentUser) {
            router.push('/login');
        }
    }, [currentUser, router]);

    if (!currentUser) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-mid), var(--gradient-end))'
            }}>
                <div style={{
                    padding: '2rem',
                    background: 'var(--card-bg)',
                    borderRadius: '0.5rem',
                    boxShadow: '0 4px 6px -1px var(--shadow-color)',
                    border: '1px solid var(--card-border)',
                    textAlign: 'center'
                }}>
                    <svg
                        className="animate-spin"
                        style={{
                            marginBottom: '1rem',
                            height: '2rem',
                            width: '2rem',
                            color: 'var(--primary-color)',
                            margin: '0 auto'
                        }}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            style={{ opacity: "0.25" }}
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        ></circle>
                        <path
                            style={{ opacity: "0.75" }}
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                    </svg>
                    <p style={{ color: 'var(--text-color)' }}>রিডাইরেক্ট করা হচ্ছে...</p>
                </div>
            </div>
        );
    }

    return children;
}
