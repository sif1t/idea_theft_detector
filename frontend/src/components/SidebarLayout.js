"use client";

import React, { useState, useEffect } from 'react';
import History from './History';
import DarkModeToggle from './DarkModeToggle';
import { useAuth } from '../context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SidebarLayout({ children, history, setHistory, onSelectIdea }) {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [isMobile, setIsMobile] = useState(false);
    const { currentUser, logout } = useAuth();
    const router = useRouter();

    // Handle logout
    const handleLogout = async () => {
        try {
            await logout();
            router.push('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    // Check if we're on mobile
    useEffect(() => {
        const checkIfMobile = () => {
            setIsMobile(window.innerWidth < 768);
            if (window.innerWidth < 768) {
                setSidebarOpen(false);
            } else {
                setSidebarOpen(true);
            }
        };

        checkIfMobile();
        window.addEventListener('resize', checkIfMobile);

        return () => window.removeEventListener('resize', checkIfMobile);
    }, []);

    const toggleSidebar = () => {
        setSidebarOpen(!isSidebarOpen);
    };

    return (
        <div className="flex h-screen">      {/* Mobile menu button */}
            {isMobile && (
                <button
                    onClick={toggleSidebar}
                    className="fixed bottom-4 right-4 z-50"
                    style={{
                        background: 'var(--primary-color)',
                        color: 'white',
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
                    }}
                >
                    {isSidebarOpen ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    )}
                </button>
            )}

            {/* Sidebar */}
            <div
                style={{
                    width: isSidebarOpen ? '280px' : '0px',
                    backgroundColor: 'var(--card-bg)',
                    borderRight: '1px solid var(--card-border)',
                    transition: 'width 0.3s ease',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    position: isMobile ? 'fixed' : 'relative',
                    height: '100%',
                    zIndex: 40,
                    boxShadow: isMobile && isSidebarOpen ? '0 0 15px rgba(0, 0, 0, 0.2)' : 'none'
                }}
            >        <div style={{
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                borderBottom: '1px solid var(--card-border)'
            }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{
                            color: 'var(--text-color)',
                            fontSize: '1.25rem',
                            fontWeight: 'bold',
                            margin: 0,
                            opacity: isSidebarOpen ? 1 : 0,
                            transition: 'opacity 0.2s ease'
                        }}>
                            আইডিয়া ইতিহাস                        </h2>
                        <DarkModeToggle />
                    </div>

                    {/* User Authentication Section */}
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        padding: '0.5rem',
                        borderRadius: '0.375rem',
                        background: 'var(--background-color)',
                        border: '1px solid var(--card-border)'
                    }}>
                        {currentUser ? (
                            <div>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    marginBottom: '0.5rem'
                                }}>
                                    <div style={{
                                        width: '2rem',
                                        height: '2rem',
                                        borderRadius: '50%',
                                        backgroundColor: 'var(--primary-color)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        fontWeight: 'bold'
                                    }}>
                                        {currentUser.displayName ? currentUser.displayName.charAt(0).toUpperCase() : currentUser.email.charAt(0).toUpperCase()}
                                    </div>
                                    <div style={{ overflow: 'hidden' }}>
                                        <p style={{
                                            margin: 0,
                                            fontWeight: '500',
                                            color: 'var(--text-color)',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis'
                                        }}>
                                            {currentUser.displayName || 'User'}
                                        </p>
                                        <p style={{
                                            margin: 0,
                                            fontSize: '0.75rem',
                                            color: 'var(--text-light)',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis'
                                        }}>
                                            {currentUser.email}
                                        </p>
                                    </div>
                                </div>                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <Link
                                        href="/profile"
                                        style={{
                                            flex: 1,
                                            padding: '0.5rem',
                                            background: 'var(--primary-color)',
                                            border: 'none',
                                            borderRadius: '0.25rem',
                                            color: 'white',
                                            textDecoration: 'none',
                                            textAlign: 'center',
                                            fontSize: '0.875rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem',
                                        }}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                            <circle cx="12" cy="7" r="4"></circle>
                                        </svg>
                                        প্রোফাইল
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        style={{
                                            flex: 1,
                                            padding: '0.5rem',
                                            background: 'transparent',
                                            border: '1px solid var(--card-border)',
                                            borderRadius: '0.25rem',
                                            color: 'var(--text-color)',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem',
                                            fontSize: '0.875rem'
                                        }}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                            <polyline points="16 17 21 12 16 7"></polyline>
                                            <line x1="21" y1="12" x2="9" y2="12"></line>
                                        </svg>
                                        লগআউট
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <Link
                                    href="/login"
                                    style={{
                                        padding: '0.5rem',
                                        background: 'var(--primary-color)',
                                        border: 'none',
                                        borderRadius: '0.25rem',
                                        color: 'white',
                                        textDecoration: 'none',
                                        textAlign: 'center',
                                        fontSize: '0.875rem',
                                        fontWeight: '500'
                                    }}
                                >
                                    লগইন করুন
                                </Link>
                                <Link
                                    href="/register"
                                    style={{
                                        padding: '0.5rem',
                                        background: 'transparent',
                                        border: '1px solid var(--primary-color)',
                                        borderRadius: '0.25rem',
                                        color: 'var(--primary-color)',
                                        textDecoration: 'none',
                                        textAlign: 'center',
                                        fontSize: '0.875rem',
                                        fontWeight: '500'
                                    }}
                                >
                                    রেজিস্টার করুন
                                </Link>
                            </div>
                        )}
                    </div>
                    <button
                        onClick={() => {
                            // Clear the current idea field and close the sidebar on mobile
                            onSelectIdea('');
                            if (isMobile) {
                                setSidebarOpen(false);
                            }
                        }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            padding: '0.75rem',
                            width: '100%',
                            background: 'var(--primary-color)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '0.375rem',
                            fontWeight: '500',
                            cursor: 'pointer',
                            opacity: isSidebarOpen ? 1 : 0,
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        নতুন আইডিয়া
                    </button>
                </div>

                {/* History items list */}
                <div style={{
                    flexGrow: 1,
                    overflowY: 'auto',
                    padding: '0.5rem',
                    opacity: isSidebarOpen ? 1 : 0,
                    transition: 'opacity 0.2s ease'
                }}>
                    {history && history.length === 0 ? (
                        <div style={{
                            color: 'var(--text-color)',
                            opacity: '0.7',
                            textAlign: 'center',
                            marginTop: '2rem',
                            padding: '1rem'
                        }}>
                            কোন আইডিয়া ইতিহাস নেই
                        </div>
                    ) : (
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.5rem'
                        }}>
                            {/* Clear all button */}
                            {history && history.length > 0 && (
                                <button
                                    onClick={() => {
                                        setHistory([]);
                                        localStorage.removeItem('ideaHistory');
                                    }}
                                    style={{
                                        background: 'var(--background-color)',
                                        color: 'var(--error)',
                                        border: '1px solid var(--card-border)',
                                        borderRadius: '0.375rem',
                                        padding: '0.5rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.5rem',
                                        cursor: 'pointer',
                                        fontSize: '0.875rem',
                                        marginBottom: '0.5rem'
                                    }}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="3 6 5 6 21 6"></polyline>
                                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                    </svg>
                                    সমস্ত ইতিহাস মুছুন
                                </button>
                            )}

                            {/* History items */}
                            {history && history.map((item, index) => (<div
                                key={index}
                                className="history-item"
                                style={{
                                    position: 'relative',
                                    marginBottom: '0.25rem'
                                }}
                            >
                                <button
                                    onClick={() => onSelectIdea(item.idea)}
                                    style={{
                                        width: '100%',
                                        textAlign: 'left',
                                        background: 'var(--background-color)',
                                        border: '1px solid var(--card-border)',
                                        borderRadius: '0.375rem',
                                        padding: '0.75rem',
                                        cursor: 'pointer',
                                        color: 'var(--text-color)',
                                        transition: 'all 0.2s ease',
                                        display: 'block'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-color-light)'}
                                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--background-color)'}
                                >
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        marginBottom: '0.25rem',
                                        alignItems: 'center'
                                    }}>
                                        <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>
                                            {new Date(item.timestamp).toLocaleDateString('bn-BD')}
                                        </span>
                                        <span style={{
                                            fontSize: '0.75rem',
                                            fontWeight: 'bold',
                                            color: item.similarity > 70 ? 'var(--error)' :
                                                item.similarity > 40 ? 'var(--warning)' : 'var(--success)'
                                        }}>
                                            {item.similarity}%
                                        </span>
                                    </div>
                                    <div style={{
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap',
                                        fontWeight: '500',
                                        maxWidth: '95%'
                                    }}>
                                        {item.idea.length > 50 ? `${item.idea.substring(0, 50)}...` : item.idea}
                                    </div>
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const newHistory = [...history];
                                        newHistory.splice(index, 1);
                                        setHistory(newHistory);
                                        localStorage.setItem('ideaHistory', JSON.stringify(newHistory));
                                    }}
                                    style={{
                                        position: 'absolute',
                                        top: '6px',
                                        right: '6px',
                                        background: 'var(--error)',
                                        color: 'white',
                                        width: '18px',
                                        height: '18px',
                                        borderRadius: '50%',
                                        border: 'none',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        fontSize: '12px',
                                        opacity: 0,
                                        transition: 'opacity 0.2s ease'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.opacity = 1}
                                    className="delete-btn"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18"></line>
                                        <line x1="6" y1="6" x2="18" y2="18"></line>
                                    </svg>
                                </button>
                            </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>      {/* Main content */}
            <div style={{
                flexGrow: 1,
                transition: 'margin-left 0.3s ease',
                marginLeft: isMobile ? '0' : '0',
                height: '100vh',
                overflow: 'auto'
            }}>
                <div style={{
                    position: 'absolute',
                    top: isMobile && isSidebarOpen ? '0' : 'auto',
                    left: '0',
                    right: '0',
                    bottom: '0',
                    background: isMobile && isSidebarOpen ? 'rgba(0, 0, 0, 0.5)' : 'transparent',
                    zIndex: isMobile && isSidebarOpen ? '30' : '-1',
                    transition: 'background 0.3s ease',
                    pointerEvents: isMobile && isSidebarOpen ? 'auto' : 'none',
                }} onClick={() => isMobile && setSidebarOpen(false)}></div>
                {children}
            </div>
        </div>
    );
}
