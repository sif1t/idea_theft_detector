"use client";

import { useState, useEffect } from 'react';

export default function History({ onSelectIdea, externalHistory, setExternalHistory }) {
    // Use local state if no external state is provided
    const [localHistory, setLocalHistory] = useState([]);
    const [isOpen, setIsOpen] = useState(false);

    // Use external history if provided, otherwise use local history
    const history = externalHistory || localHistory;
    const setHistory = (newHistory) => {
        if (setExternalHistory) {
            setExternalHistory(newHistory);
        } else {
            setLocalHistory(newHistory);
        }
    }; useEffect(() => {
        // Only load from localStorage if no external history is provided
        if (!externalHistory) {
            const savedHistory = localStorage.getItem('ideaHistory');
            if (savedHistory) {
                try {
                    setHistory(JSON.parse(savedHistory));
                } catch (e) {
                    console.error('Error parsing saved history:', e);
                    setHistory([]);
                }
            }
        }
    }, [externalHistory]);

    const toggleHistory = () => {
        setIsOpen(!isOpen);
    };

    const clearHistory = () => {
        localStorage.removeItem('ideaHistory');
        setHistory([]);
    };

    const deleteHistoryItem = (indexToDelete, event) => {
        // Prevent the button click from triggering the parent button
        event.stopPropagation();

        // Create a new array without the deleted item
        const updatedHistory = history.filter((_, index) => index !== indexToDelete);

        // Update state and localStorage
        setHistory(updatedHistory);

        if (updatedHistory.length > 0) {
            localStorage.setItem('ideaHistory', JSON.stringify(updatedHistory));
        } else {
            localStorage.removeItem('ideaHistory');
        }
    };

    const handleSelectIdea = (idea) => {
        if (onSelectIdea) {
            onSelectIdea(idea);
            setIsOpen(false);
        }
    };

    return (
        <div className="history-widget" style={{
            position: 'relative',
            zIndex: 10
        }}>
            <button
                onClick={toggleHistory}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-light)',
                    padding: '0.5rem',
                    borderRadius: '0.25rem',
                    transition: 'background-color 0.3s ease'
                }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                ইতিহাস
            </button>

            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    right: '0',
                    width: '300px',
                    maxWidth: '90vw',
                    maxHeight: '400px',
                    overflowY: 'auto',
                    background: 'var(--card-bg)',
                    borderRadius: '0.5rem',
                    boxShadow: '0 4px 20px var(--shadow-color)',
                    border: '1px solid var(--card-border)',
                    padding: '1rem',
                    marginTop: '0.5rem',
                    color: 'var(--text-color)'
                }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1rem'
                    }}>
                        <h3 style={{ margin: 0 }}>আপনার আগের আইডিয়া</h3>
                        {history.length > 0 && (
                            <button
                                onClick={clearHistory}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--error)',
                                    cursor: 'pointer',
                                    padding: '0.25rem',
                                    fontSize: '0.875rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.25rem'
                                }}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="3 6 5 6 21 6"></polyline>
                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                </svg>
                                মুছে ফেলুন
                            </button>
                        )}
                    </div>

                    {history.length === 0 ? (
                        <p style={{ color: 'var(--text-color)', opacity: 0.7, textAlign: 'center', padding: '1rem 0' }}>
                            কোন আইডিয়া সংরক্ষণ করা হয়নি
                        </p>
                    ) : (
                        <ul style={{
                            listStyle: 'none',
                            padding: 0,
                            margin: 0,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.5rem'
                        }}>
                            {history.map((item, index) => (<li key={index} style={{
                                position: 'relative'
                            }}>
                                <button
                                    onClick={() => handleSelectIdea(item.idea)}
                                    style={{
                                        width: '100%',
                                        textAlign: 'left',
                                        background: 'var(--background-color)',
                                        border: '1px solid var(--card-border)',
                                        borderRadius: '0.5rem',
                                        padding: '0.75rem 1.5rem 0.75rem 0.75rem',
                                        cursor: 'pointer',
                                        color: 'var(--text-color)',
                                        transition: 'all 0.2s ease',
                                        position: 'relative'
                                    }}
                                >
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        marginBottom: '0.25rem',
                                        fontSize: '0.75rem',
                                        opacity: 0.7
                                    }}>
                                        <span>
                                            {new Date(item.timestamp).toLocaleDateString('bn-BD')}
                                        </span>
                                        <span style={{
                                            color: item.similarity > 70 ? 'var(--error)' :
                                                item.similarity > 40 ? 'var(--warning)' :
                                                    'var(--success)'
                                        }}>
                                            {item.similarity}%
                                        </span>
                                    </div>
                                    <div style={{
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap'
                                    }}>
                                        {item.idea}
                                    </div>
                                </button>                                    <button
                                    onClick={(e) => deleteHistoryItem(index, e)}
                                    style={{
                                        position: 'absolute',
                                        right: '0.5rem',
                                        top: '0.5rem',
                                        background: 'var(--error)',
                                        border: 'none',
                                        color: 'white',
                                        cursor: 'pointer',
                                        padding: '0.15rem',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: '1.25rem',
                                        height: '1.25rem',
                                        fontSize: '0.75rem',
                                        opacity: 0.8,
                                        transition: 'all 0.2s ease'
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.opacity = '1';
                                        e.currentTarget.style.transform = 'scale(1.1)';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.opacity = '0.8';
                                        e.currentTarget.style.transform = 'scale(1)';
                                    }}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18"></line>
                                        <line x1="6" y1="6" x2="18" y2="18"></line>
                                    </svg>
                                </button>
                            </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </div>
    );
}
