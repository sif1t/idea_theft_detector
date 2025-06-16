"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const { resetPassword } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setMessage('');
            setError('');
            setLoading(true);
            await resetPassword(email);
            setMessage('আপনার ইমেইলে পাসওয়ার্ড রিসেট করার নির্দেশনা পাঠানো হয়েছে।');
        } catch (error) {
            console.error("Error resetting password: ", error);
            setError('পাসওয়ার্ড রিসেট করতে সমস্যা হচ্ছে। ইমেইল সঠিক কিনা চেক করুন।');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="gradient-bg flex flex-col" style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-mid), var(--gradient-end))"
        }}>
            <div style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "1rem",
            }}>
                <div className="glass-card" style={{
                    width: "100%",
                    maxWidth: "28rem",
                    padding: "2rem",
                }}>
                    <div style={{
                        display: "flex",
                        justifyContent: "center",
                        marginBottom: "1.5rem",
                    }}>
                        <div style={{
                            background: "linear-gradient(90deg, var(--primary-color), var(--secondary-color))",
                            padding: "0.25rem",
                            borderRadius: "50%",
                        }}>
                            <div style={{
                                background: "var(--card-bg)",
                                borderRadius: "50%",
                                padding: "0.5rem",
                            }}>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    style={{
                                        width: "2rem",
                                        height: "2rem",
                                        color: "var(--primary-color)",
                                    }}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <h1 className="gradient-text text-center" style={{
                        fontWeight: "bold",
                        fontSize: "1.875rem",
                        marginBottom: "0.5rem",
                        background: "linear-gradient(90deg, var(--primary-color), var(--accent-color), var(--secondary-color))",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        WebkitTextFillColor: "transparent"
                    }}>
                        পাসওয়ার্ড রিসেট করুন
                    </h1>
                    <p className="text-center" style={{
                        color: "var(--text-light)",
                        opacity: 0.8,
                        marginBottom: "1.5rem"
                    }}>
                        আপনার ইমেইল লিখুন, আমরা পাসওয়ার্ড রিসেট লিংক পাঠাব
                    </p>

                    {error && (
                        <div style={{
                            background: "#fef2f2",
                            borderLeft: "4px solid #ef4444",
                            padding: "1rem",
                            marginBottom: "1.5rem",
                            borderRadius: "0.25rem",
                            color: "#b91c1c"
                        }}>
                            <div style={{ display: "flex", alignItems: "center" }}>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    style={{
                                        height: "1.25rem",
                                        width: "1.25rem",
                                        marginRight: "0.5rem",
                                    }}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                    />
                                </svg>
                                <p style={{ fontWeight: "500" }}>{error}</p>
                            </div>
                        </div>
                    )}

                    {message && (
                        <div style={{
                            background: "#ecfdf5",
                            borderLeft: "4px solid #10b981",
                            padding: "1rem",
                            marginBottom: "1.5rem",
                            borderRadius: "0.25rem",
                            color: "#065f46"
                        }}>
                            <div style={{ display: "flex", alignItems: "center" }}>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    style={{
                                        height: "1.25rem",
                                        width: "1.25rem",
                                        marginRight: "0.5rem",
                                    }}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M5 13l4 4L19 7"
                                    />
                                </svg>
                                <p style={{ fontWeight: "500" }}>{message}</p>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: "1.5rem" }}>
                            <label
                                htmlFor="email"
                                style={{
                                    display: "block",
                                    marginBottom: "0.5rem",
                                    fontWeight: "500",
                                    color: "var(--text-color)"
                                }}
                            >
                                ইমেইল
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={{
                                    width: "100%",
                                    padding: "0.75rem",
                                    fontSize: "1rem",
                                    border: "1px solid var(--card-border)",
                                    borderRadius: "0.375rem",
                                    outline: "none",
                                    background: "var(--card-bg)",
                                    color: "var(--text-color)",
                                    boxShadow: "inset 0 2px 4px 0 var(--shadow-color)",
                                }}
                                placeholder="আপনার ইমেইল লিখুন"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn btn-primary"
                            style={{
                                width: "100%",
                                marginTop: "0.5rem",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "0.5rem",
                            }}
                        >
                            {loading ? (
                                <>
                                    <svg
                                        className="animate-spin"
                                        style={{
                                            marginRight: "0.5rem",
                                            height: "1.25rem",
                                            width: "1.25rem",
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
                                    প্রক্রিয়া চলছে...
                                </>
                            ) : (
                                <>
                                    পাসওয়ার্ড রিসেট লিংক পাঠান
                                </>
                            )}
                        </button>
                    </form>

                    <div style={{
                        marginTop: "1.5rem",
                        textAlign: "center",
                        fontSize: "0.875rem",
                        color: "var(--text-light)"
                    }}>
                        <p>
                            <Link href="/login" style={{
                                color: "var(--primary-color)",
                                fontWeight: "500",
                                textDecoration: "none",
                            }}>
                                লগইন পেজে ফিরে যান
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
