"use client";

import { useState, useEffect } from 'react';

export default function AdvancedSearch({ searchQuery }) {
    const [activeTab, setActiveTab] = useState('google');
    const [isExpanded, setIsExpanded] = useState(true); // Start expanded
    const [previews, setPreviews] = useState({});
    const [loading, setLoading] = useState(false);

    // Generate search URLs for different platforms
    const searchUrls = {
        google: `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`,
        youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`,
        github: `https://github.com/search?q=${encodeURIComponent(searchQuery)}&type=repositories`,
        reddit: `https://www.reddit.com/search/?q=${encodeURIComponent(searchQuery)}`
    };

    // Icon components for each platform
    const icons = {
        google: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
                <path fill="currentColor" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
            </svg>
        ),
        youtube: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
                <path fill="currentColor" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
        ),
        github: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
                <path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
        ),
        reddit: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
                <path fill="currentColor" d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
            </svg>
        )
    };

    // Toggle expanded state
    const toggleExpanded = () => {
        setIsExpanded(!isExpanded);

        // If we're expanding and we don't have previews for the active tab, fetch them
        if (!isExpanded && !previews[activeTab] && searchQuery) {
            fetchPreviews(activeTab);
        }
    };

    // Fetch search previews for the active platform
    const fetchPreviews = async (platform) => {
        if (!searchQuery) return;

        setLoading(true);
        try {
            const response = await fetch("http://localhost:8000/advanced_search", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    query: searchQuery,
                    platform: platform
                }),
            });

            if (!response.ok) {
                throw new Error("API request failed");
            }

            const data = await response.json();
            setPreviews(prev => ({
                ...prev,
                [platform]: data.results
            }));
        } catch (error) {
            console.error("Error fetching previews:", error);
        } finally {
            setLoading(false);
        }
    };

    // Fetch initial data when component mounts
    useEffect(() => {
        if (searchQuery && isExpanded && !previews[activeTab]) {
            fetchPreviews(activeTab);
        }
    }, [searchQuery]);

    // When active tab changes, fetch previews if we don't have them yet
    useEffect(() => {
        if (isExpanded && !previews[activeTab] && searchQuery) {
            fetchPreviews(activeTab);
        }
    }, [activeTab, isExpanded, searchQuery]);

    // Open search in a new tab
    const openSearch = () => {
        window.open(searchUrls[activeTab], '_blank');
    };

    if (!searchQuery) return null;

    return (
        <div style={{
            marginTop: '1.5rem',
            background: 'var(--card-bg)',
            borderRadius: '0.5rem',
            padding: '1.25rem',
            boxShadow: '0 4px 6px -1px var(--shadow-color)',
            border: '1px solid var(--card-border)',
            color: 'var(--text-color)'
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem'
            }}>
                <h3 style={{
                    fontSize: '1.125rem',
                    fontWeight: '600',
                    color: 'var(--primary-color)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    margin: 0
                }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    উন্নত অনুসন্ধান
                </h3>
                <button
                    onClick={toggleExpanded}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--primary-color)',
                        cursor: 'pointer',
                        padding: '0.25rem',
                        display: 'flex',
                        alignItems: 'center'
                    }}
                >
                    {isExpanded ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="18 15 12 9 6 15"></polyline>
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    )}
                </button>
            </div>

            {isExpanded && (
                <>
                    <div style={{
                        display: 'flex',
                        borderBottom: '1px solid var(--card-border)',
                        marginBottom: '1rem',
                        overflowX: 'auto',
                        scrollbarWidth: 'thin'
                    }}>
                        {Object.keys(searchUrls).map(platform => (
                            <button
                                key={platform}
                                onClick={() => setActiveTab(platform)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    padding: '0.5rem 1rem',
                                    background: 'transparent',
                                    border: 'none',
                                    borderBottom: activeTab === platform ? '2px solid var(--primary-color)' : '2px solid transparent',
                                    color: activeTab === platform ? 'var(--primary-color)' : 'var(--text-color)',
                                    cursor: 'pointer',
                                    fontWeight: activeTab === platform ? '600' : 'normal',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                <span style={{ color: activeTab === platform ? 'var(--primary-color)' : 'var(--text-color)' }}>
                                    {icons[platform]}
                                </span>
                                <span style={{ textTransform: 'capitalize' }}>{platform}</span>
                            </button>
                        ))}
                    </div>                    <div style={{ padding: '0.5rem 0' }}>
                        <p style={{
                            marginBottom: '1rem',
                            fontSize: '0.9rem',
                            color: 'var(--text-color)',
                            opacity: 0.8
                        }}>
                            আপনার আইডিয়া "{searchQuery.length > 40 ? searchQuery.substring(0, 40) + '...' : searchQuery}" {activeTab === 'google' ? 'গুগলে' :
                                activeTab === 'youtube' ? 'ইউটিউবে' :
                                    activeTab === 'github' ? 'গিটহাবে' :
                                        'রেডিটে'} অনুসন্ধান করুন।
                        </p>

                        {/* Preview Results */}
                        <div style={{
                            marginBottom: '1rem',
                            maxHeight: '200px',
                            overflowY: 'auto',
                            background: 'var(--background-color)',
                            borderRadius: '0.375rem',
                            border: '1px solid var(--card-border)',
                            padding: '0.75rem',
                        }}>
                            {loading ? (
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    padding: '1rem'
                                }}>
                                    <svg
                                        style={{
                                            animation: 'spin 1s linear infinite',
                                            height: '1.5rem',
                                            width: '1.5rem',
                                            color: 'var(--primary-color)'
                                        }}
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                </div>
                            ) : previews[activeTab] && previews[activeTab].length > 0 ? (
                                <ul style={{
                                    listStyleType: 'disc',
                                    paddingLeft: '1.5rem',
                                    margin: 0
                                }}>
                                    {previews[activeTab].map((item, i) => (
                                        <li key={i} style={{
                                            marginBottom: '0.5rem',
                                            color: 'var(--text-color)',
                                            fontSize: '0.9rem'
                                        }}>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div style={{
                                    textAlign: 'center',
                                    padding: '1rem',
                                    color: 'var(--text-color)',
                                    opacity: 0.7,
                                    fontSize: '0.9rem'
                                }}>
                                    {previews[activeTab] && previews[activeTab].length === 0
                                        ? 'কোনো ফলাফল পাওয়া যায়নি'
                                        : 'প্রিভিউ দেখতে অনুসন্ধান বোতামে ক্লিক করুন'}
                                </div>
                            )}
                        </div>

                        <button
                            onClick={openSearch}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                width: '100%',
                                padding: '0.75rem',
                                background: 'var(--primary-color)',
                                color: 'white',
                                borderRadius: '0.375rem',
                                border: 'none',
                                fontWeight: '500',
                                cursor: 'pointer',
                                transition: 'background 0.2s ease'
                            }}
                            onMouseOver={(e) => e.target.style.filter = 'brightness(110%)'}
                            onMouseOut={(e) => e.target.style.filter = 'brightness(100%)'}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                            {activeTab === 'google' ? 'গুগলে অনুসন্ধান করুন' :
                                activeTab === 'youtube' ? 'ইউটিউবে অনুসন্ধান করুন' :
                                    activeTab === 'github' ? 'গিটহাবে অনুসন্ধান করুন' :
                                        'রেডিটে অনুসন্ধান করুন'}
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
