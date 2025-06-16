"use client";

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import ProtectedRoute from '../../components/ProtectedRoute';
import Link from 'next/link';

export default function ProfilePage() {
    const { currentUser, updateUserProfile } = useAuth();
    const [displayName, setDisplayName] = useState(currentUser?.displayName || '');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setError('');
            setMessage('');
            setLoading(true);

            await updateUserProfile({ displayName });
            setMessage('প্রোফাইল সফলভাবে আপডেট হয়েছে।');
        } catch (error) {
            console.error("Error updating profile: ", error);
            setError('প্রোফাইল আপডেট করতে সমস্যা হয়েছে।');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ProtectedRoute>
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
                        maxWidth: "32rem",
                        padding: "2rem",
                    }}>
                        <Link
                            href="/"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                color: "var(--primary-color)",
                                textDecoration: "none",
                                marginBottom: "1.5rem",
                                fontWeight: "500"
                            }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m15 18-6-6 6-6" />
                            </svg>
                            হোম পেজে ফিরে যান
                        </Link>

                        <h1 className="gradient-text" style={{
                            fontWeight: "bold",
                            fontSize: "1.875rem",
                            marginBottom: "0.5rem",
                            background: "linear-gradient(90deg, var(--primary-color), var(--accent-color), var(--secondary-color))",
                            WebkitBackgroundClip: "text",
                            backgroundClip: "text",
                            WebkitTextFillColor: "transparent"
                        }}>
                            প্রোফাইল
                        </h1>

                        <div style={{
                            marginTop: "1.5rem",
                            padding: "1.5rem",
                            borderRadius: "0.375rem",
                            background: "var(--card-bg)",
                            border: "1px solid var(--card-border)",
                            boxShadow: "0 2px 4px var(--shadow-color)"
                        }}>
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

                            <div style={{
                                display: "flex",
                                alignItems: "center",
                                marginBottom: "1.5rem",
                                gap: "1rem"
                            }}>
                                <div style={{
                                    width: "4rem",
                                    height: "4rem",
                                    borderRadius: "50%",
                                    backgroundColor: "var(--primary-color)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "white",
                                    fontSize: "1.5rem",
                                    fontWeight: "bold"
                                }}>
                                    {currentUser?.displayName ? currentUser.displayName.charAt(0).toUpperCase() : currentUser?.email.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h2 style={{
                                        margin: "0",
                                        fontSize: "1.25rem",
                                        fontWeight: "600",
                                        color: "var(--text-color)"
                                    }}>
                                        {currentUser?.displayName || 'User'}
                                    </h2>
                                    <p style={{
                                        margin: "0",
                                        color: "var(--text-light)"
                                    }}>
                                        {currentUser?.email}
                                    </p>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit}>
                                <div style={{ marginBottom: "1.5rem" }}>
                                    <label
                                        htmlFor="displayName"
                                        style={{
                                            display: "block",
                                            marginBottom: "0.5rem",
                                            fontWeight: "500",
                                            color: "var(--text-color)"
                                        }}
                                    >
                                        আপনার নাম
                                    </label>
                                    <input
                                        type="text"
                                        id="displayName"
                                        value={displayName}
                                        onChange={(e) => setDisplayName(e.target.value)}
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
                                        placeholder="আপনার নাম লিখুন"
                                    />
                                </div>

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
                                        value={currentUser?.email}
                                        disabled
                                        style={{
                                            width: "100%",
                                            padding: "0.75rem",
                                            fontSize: "1rem",
                                            border: "1px solid var(--card-border)",
                                            borderRadius: "0.375rem",
                                            outline: "none",
                                            background: "var(--background-color)",
                                            color: "var(--text-light)",
                                            boxShadow: "inset 0 2px 4px 0 var(--shadow-color)",
                                        }}
                                        placeholder="Your email"
                                    />
                                    <p style={{
                                        fontSize: "0.75rem",
                                        color: "var(--text-light)",
                                        marginTop: "0.5rem"
                                    }}>
                                        * ইমেইল পরিবর্তন করা যাবে না
                                    </p>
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
                                            আপডেট হচ্ছে...
                                        </>
                                    ) : (
                                        <>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                                                <polyline points="17 21 17 13 7 13 7 21"></polyline>
                                                <polyline points="7 3 7 8 15 8"></polyline>
                                            </svg>
                                            প্রোফাইল আপডেট করুন
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
