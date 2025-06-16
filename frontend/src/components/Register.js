"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { signup } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            return setError('পাসওয়ার্ড মিলছে না।');
        }

        if (password.length < 6) {
            return setError('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
        }

        try {
            setError('');
            setLoading(true);
            await signup(email, password, name);
            router.push('/'); // Redirect to home page after registration
        } catch (error) {
            console.error("Error signing up: ", error);
            if (error.code === 'auth/email-already-in-use') {
                setError('এই ইমেইল দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট আছে।');
            } else {
                setError('রেজিস্ট্রেশন করতে সমস্যা হচ্ছে।');
            }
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
                                        d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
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
                        রেজিস্টার করুন
                    </h1>
                    <p className="text-center" style={{
                        color: "var(--text-light)",
                        opacity: 0.8,
                        marginBottom: "1.5rem"
                    }}>
                        আপনার আইডিয়া সেভ করার জন্য অ্যাকাউন্ট খুলুন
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

                    <form onSubmit={handleSubmit}>
                        {/* Name field */}
                        <div style={{ marginBottom: "1.5rem" }}>
                            <label
                                htmlFor="name"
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
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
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
                                placeholder="আপনার নাম লিখুন"
                            />
                        </div>

                        {/* Email field */}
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

                        {/* Password field */}
                        <div style={{ marginBottom: "1.5rem" }}>
                            <label
                                htmlFor="password"
                                style={{
                                    display: "block",
                                    marginBottom: "0.5rem",
                                    fontWeight: "500",
                                    color: "var(--text-color)"
                                }}
                            >
                                পাসওয়ার্ড
                            </label>
                            <div style={{ position: "relative" }}>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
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
                                    placeholder="পাসওয়ার্ড লিখুন"
                                    minLength={6}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{
                                        position: "absolute",
                                        right: "0.75rem",
                                        top: "50%",
                                        transform: "translateY(-50%)",
                                        background: "none",
                                        border: "none",
                                        color: "var(--text-light)",
                                        cursor: "pointer",
                                        padding: "0",
                                    }}
                                >
                                    {showPassword ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
                                            <circle cx="12" cy="12" r="3"></circle>
                                        </svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path>
                                            <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path>
                                            <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path>
                                            <line x1="2" x2="22" y1="2" y2="22"></line>
                                        </svg>
                                    )}
                                </button>
                            </div>
                            <p style={{
                                fontSize: "0.75rem",
                                color: "var(--text-light)",
                                marginTop: "0.5rem"
                            }}>
                                * পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে
                            </p>
                        </div>

                        {/* Confirm Password field */}
                        <div style={{ marginBottom: "1.5rem" }}>
                            <label
                                htmlFor="confirmPassword"
                                style={{
                                    display: "block",
                                    marginBottom: "0.5rem",
                                    fontWeight: "500",
                                    color: "var(--text-color)"
                                }}
                            >
                                পাসওয়ার্ড নিশ্চিত করুন
                            </label>
                            <input
                                type={showPassword ? "text" : "password"}
                                id="confirmPassword"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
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
                                placeholder="পাসওয়ার্ড আবার লিখুন"
                                minLength={6}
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
                                    রেজিস্টার করুন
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
                            ইতিমধ্যে অ্যাকাউন্ট আছে?{" "}
                            <Link href="/login" style={{
                                color: "var(--primary-color)",
                                fontWeight: "500",
                                textDecoration: "none",
                            }}>
                                লগইন করুন
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
