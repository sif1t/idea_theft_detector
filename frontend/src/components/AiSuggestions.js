"use client";

import { useState, useEffect } from 'react';

export default function AiSuggestions({ idea, similarity }) {
    const [suggestions, setSuggestions] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isExpanded, setIsExpanded] = useState(true);
    const [selectedSuggestion, setSelectedSuggestion] = useState(null);
    const [apiError, setApiError] = useState(false);
    const [copiedImprovement, setCopiedImprovement] = useState(null);

    // Reset error state when idea changes
    useEffect(() => {
        setApiError(false);
    }, [idea]);

    // Toggle expanded state 
    const toggleExpanded = () => {
        setIsExpanded(!isExpanded);
    };
    // Get AI suggestions for the idea
    const generateSuggestions = async () => {
        if (!idea || loading) return;
        

        setLoading(true);
        try {
            // Real API call to our backend
            const response = await fetch("http://localhost:8000/ai_suggestions", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    idea: idea,
                    similarity: similarity
                }),
            });

            if (!response.ok) {
                throw new Error("API request failed");
            }

            const data = await response.json();

            // Parse suggestions from response
            let generatedSuggestions;
            try {
                // If the API returns JSON string, parse it
                if (typeof data.suggestions === 'string') {
                    generatedSuggestions = JSON.parse(data.suggestions).suggestions;
                } else if (data.suggestions.suggestions) {
                    // If it returns an object with nested suggestions
                    generatedSuggestions = data.suggestions.suggestions;
                } else {
                    // Fallback
                    throw new Error('Invalid response format');
                }
            } catch (parseError) {
                console.error("Error parsing suggestions:", parseError);
                throw new Error("Invalid suggestions format");
            }

            setSuggestions(generatedSuggestions);
        } catch (error) {
            console.error("Error generating suggestions:", error);
            setApiError(true);

            // Fallback to client-side generated suggestions if API fails
            await new Promise(resolve => setTimeout(resolve, 500)); // Add a small delay

            // Generate different suggestions based on similarity score (fallback)
            let generatedSuggestions;
            if (similarity > 70) {
                // High similarity - suggest major changes
                generatedSuggestions = [
                    {
                        id: 1,
                        title: "ভিন্ন লক্ষ্যদর্শক সমাধান",
                        description: `আপনার "${idea.substring(0, 30)}${idea.length > 30 ? '...' : ''}" আইডিয়াটি অন্য একটি বিদ্যমান ধারণার সাথে মিল রয়েছে। আপনি একটি নির্দিষ্ট ক্ষেত্রে ফোকাস করে বা ভিন্ন গ্রাহক সেগমেন্টের জন্য এটি কাস্টমাইজ করতে পারেন।`,
                        improvements: [
                            "একটি নির্দিষ্ট উদ্যোগ বা শিল্পের জন্য আপনার ধারণাটি অনুকূল করুন",
                            "আপনার আইডিয়ার একটি অনন্য প্রযুক্তিগত দিক খুঁজুন",
                            "আপনার পণ্য বা সেবার মূল্য প্রস্তাবনা পরিবর্তন করুন"
                        ]
                    },
                    {
                        id: 2,
                        title: "অনন্য সংমিশ্রণ",
                        description: "দুটি বিদ্যমান ধারণা একত্রিত করে একটি অনন্য সমাধান তৈরি করুন। এটি সহজে অনুকরণযোগ্য নয় এমন একটি অনন্য মূল্য প্রস্তাব তৈরি করতে পারে।",
                        improvements: [
                            "আপনার মূল ধারণার সাথে একটি সম্পূর্ণ ভিন্ন শিল্প থেকে কৌশল একত্রিত করুন",
                            "একটি অনন্য ব্যবহারকারীর অভিজ্ঞতা বা ইন্টারফেস প্রস্তাব করুন",
                            "একটি উদ্ভাবনী সাবস্ক্রিপশন বা রাজস্ব মডেল বিবেচনা করুন"
                        ]
                    },
                    {
                        id: 3,
                        title: "সম্পূর্ণ নতুন মার্কেট সেগমেন্ট",
                        description: "আপনার ধারণাটিকে এমন একটি বাজারে নিয়ে যান যেখানে এটি আগে প্রয়োগ করা হয়নি। নতুন বাজারে অনন্য চাহিদা থাকতে পারে যা আপনার সমাধানকে বিশেষভাবে মূল্যবান করে তোলে।",
                        improvements: [
                            "আপনার পণ্য বা পরিষেবাটি অনন্য চাহিদা সহ অন্য জনসংখ্যার জন্য অভিযোজিত করুন",
                            "উন্নয়নশীল বাজার বা ভিন্ন ভৌগলিক অঞ্চলে প্রয়োগ বিবেচনা করুন",
                            "শিক্ষা, স্বাস্থ্যসেবা বা অন্যান্য বিশেষ ক্ষেত্রের জন্য একটি নিবেদিত সংস্করণ বিকাশ করুন"
                        ]
                    }
                ];
            } else if (similarity > 40) {
                // Medium similarity - suggest moderate improvements
                generatedSuggestions = [
                    {
                        id: 1,
                        title: "আপনার প্রস্তাব শক্তিশালী করুন",
                        description: `আপনার "${idea.substring(0, 30)}${idea.length > 30 ? '...' : ''}" আইডিয়াটি আংশিকভাবে অন্য ধারণার সাথে মিলে যায়। আপনি এটিকে অনন্য বৈশিষ্ট্য এবং উপকারিতা যোগ করে আরও শক্তিশালী করতে পারেন।`,
                        improvements: [
                            "আপনার প্রযুক্তিগত সুবিধা বা উদ্ভাবন হাইলাইট করুন",
                            "গ্রাহকদের জন্য আপনার মূল্য প্রস্তাবের উন্নতি করুন",
                            "আপনার বাজার অবস্থানকে আরও সুস্পষ্ট করুন"
                        ]
                    },
                    {
                        id: 2,
                        title: "বৈশিষ্ট্য সেট বাড়ান",
                        description: "প্রতিযোগিতামূলক বিকল্পগুলির থেকে আপনার আইডিয়ার পার্থক্য বাড়ানোর জন্য বৈশিষ্ট্য এবং কার্যকারিতা যোগ করুন।",
                        improvements: [
                            "ব্যবহারকারীর জন্য পৃষ্ঠপোষক কার্যকারিতা যোগ করুন",
                            "অন্যান্য জনপ্রিয় প্ল্যাটফর্ম বা সরঞ্জামগুলির সাথে একীকরণ অন্বেষণ করুন",
                            "ডেটা বিশ্লেষণ বা রিপোর্টিং যোগ করার সম্ভাবনা খুঁজুন"
                        ]
                    },
                    {
                        id: 3,
                        title: "দক্ষতা এবং কার্যকারিতা উন্নত করুন",
                        description: "আপনার সমাধানকে আরও দক্ষ, সাশ্রয়ী বা ব্যবহারকারী-বান্ধব করে তার মূল্যকে বাড়ান।",
                        improvements: [
                            "প্রক্রিয়া দক্ষতা উন্নত করুন বা ব্যয় কমান",
                            "একটি আরও সহজ এবং আকর্ষণীয় ব্যবহারকারীর ইন্টারফেস ডিজাইন করুন",
                            "কাস্টমাইজেশন বা ব্যক্তিগতকরণের বিকল্প যোগ করুন"
                        ]
                    }
                ];
            } else {
                // Low similarity - suggest refinement and expansion
                generatedSuggestions = [
                    {
                        id: 1,
                        title: "সম্প্রসারণ এবং পরিমার্জন",
                        description: `আপনার "${idea.substring(0, 30)}${idea.length > 30 ? '...' : ''}" আইডিয়াটি অনন্য বলে মনে হচ্ছে! এটিকে আরও শক্তিশালী করতে, আপনি কয়েকটি দিক বিস্তার করতে পারেন।`,
                        improvements: [
                            "আপনার টার্গেট গ্রাহক এবং বাজার সম্পর্কে আরও বিশদ বিশ্লেষণ করুন",
                            "আপনার আইডিয়া বাস্তবায়নের জন্য একটি পরিকল্পনা তৈরি করুন",
                            "সম্ভাব্য অংশীদার এবং বিনিয়োগকারীদের সনাক্ত করুন"
                        ]
                    },
                    {
                        id: 2,
                        title: "বাজার পরীক্ষা",
                        description: "আপনার ধারনাটি আরও বিকশিত করার আগে, সম্ভাব্য গ্রাহকদের কাছ থেকে প্রতিক্রিয়া সংগ্রহ করুন।",
                        improvements: [
                            "আপনার অনন্য মূল্য প্রস্তাব সুস্পষ্টভাবে সংজ্ঞায়িত করুন",
                            "সম্ভাব্য গ্রাহকদের সাথে সাক্ষাৎকার পরিচালনা করুন",
                            "একটি এমভিপি বা প্রোটোটাইপ তৈরি করুন যা দ্রুত পরীক্ষা করা যায়"
                        ]
                    },
                    {
                        id: 3,
                        title: "স্কেলিং রনোীতি",
                        description: "আপনার নতুন আইডিয়া পরিমাপযোগ্যতা এবং দীর্ঘমেয়াদী সাফল্যের জন্য পরিকল্পনা করুন।",
                        improvements: [
                            "আপনার ব্যবসার মডেল এবং রাজস্বের ধারা বিকাশ করুন",
                            "বিভিন্ন বাজারে প্রসারিত করার সুযোগ সনাক্ত করুন",
                            "আপনার বৌদ্ধিক সম্পত্তি সুরক্ষিত করার জন্য পদক্ষেপ নিন"
                        ]
                    }
                ];
            }

            setSuggestions(generatedSuggestions);
        } finally {
            setLoading(false);
        }
    };

    // View details of a particular suggestion
    const viewSuggestionDetails = (suggestion) => {
        setSelectedSuggestion(suggestion);
    };

    // Go back to suggestions list
    const backToSuggestions = () => {
        setSelectedSuggestion(null);
    };

    // Copy improvement to clipboard
    const copyToClipboard = (improvement, index) => {
        navigator.clipboard.writeText(improvement).then(() => {
            setCopiedImprovement(index);
            setTimeout(() => setCopiedImprovement(null), 2000);
        });
    };

    if (!idea) return null;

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
                        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                    </svg>
                    AI পরামর্শ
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
                <div>
                    {!suggestions ? (
                        <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                            {apiError && (
                                <div style={{
                                    padding: '0.75rem',
                                    marginBottom: '1rem',
                                    background: 'rgba(254, 226, 226, 0.7)',
                                    color: '#991b1b',
                                    borderRadius: '0.375rem',
                                    fontSize: '0.875rem',
                                    border: '1px solid rgba(220, 38, 38, 0.2)'
                                }}>
                                    <p style={{ marginBottom: '0.5rem', fontWeight: '500' }}>
                                        OpenAI API কী সেট করা নেই।
                                    </p>
                                    <p style={{ fontSize: '0.75rem' }}>
                                        পূর্ণ কার্যকারিতার জন্য, ব্যাকএন্ড .env ফাইলে একটি OpenAI API কী সেট করুন।
                                        বর্তমানে এটি পূর্বনির্ধারিত পরামর্শ দেখাচ্ছে。
                                    </p>
                                </div>
                            )}
                            <p style={{
                                marginBottom: '1rem',
                                color: 'var(--text-color)',
                                opacity: 0.8
                            }}>
                                আপনার আইডিয়া উন্নত করতে এআই থেকে পরামর্শ পান
                            </p>
                            <button
                                onClick={generateSuggestions}
                                disabled={loading}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    margin: '0 auto',
                                    padding: '0.75rem 1.5rem',
                                    background: 'var(--primary-color)',
                                    color: 'white',
                                    borderRadius: '0.375rem',
                                    border: 'none',
                                    fontWeight: '500',
                                    cursor: loading ? 'wait' : 'pointer',
                                    transition: 'background 0.2s ease'
                                }}
                                onMouseOver={(e) => !loading && (e.target.style.filter = 'brightness(110%)')}
                                onMouseOut={(e) => !loading && (e.target.style.filter = 'brightness(100%)')}
                            >
                                {loading ? (
                                    <>
                                        <svg
                                            style={{
                                                animation: 'spin 1s linear infinite',
                                                height: '1.25rem',
                                                width: '1.25rem'
                                            }}
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        পরামর্শ তৈরি করা হচ্ছে...
                                    </>
                                ) : (
                                    <>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                                        </svg>
                                        পরামর্শ তৈরি করুন
                                    </>
                                )}
                            </button>
                        </div>
                    ) : selectedSuggestion ? (
                        <div style={{ padding: '0.5rem 0' }}>
                            <button
                                onClick={backToSuggestions}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.25rem',
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--primary-color)',
                                    cursor: 'pointer',
                                    padding: '0.5rem 0.25rem',
                                    marginBottom: '1rem',
                                    fontWeight: '500',
                                    fontSize: '0.875rem'
                                }}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="19" y1="12" x2="5" y2="12"></line>
                                    <polyline points="12 19 5 12 12 5"></polyline>
                                </svg>
                                সমস্ত পরামর্শ দেখুন
                            </button>

                            <div style={{
                                background: 'var(--background-color)',
                                borderRadius: '0.5rem',
                                padding: '1.25rem',
                                marginBottom: '1rem'
                            }}>
                                <h4 style={{
                                    fontSize: '1.125rem',
                                    fontWeight: '600',
                                    marginBottom: '0.75rem',
                                    color: 'var(--primary-color)'
                                }}>
                                    {selectedSuggestion.title}
                                </h4>
                                <p style={{ marginBottom: '1.5rem' }}>{selectedSuggestion.description}</p>

                                <h5 style={{
                                    fontSize: '0.875rem',
                                    fontWeight: '600',
                                    marginBottom: '0.75rem',
                                    color: 'var(--text-color)'
                                }}>
                                    উন্নতির জন্য পরামর্শ:
                                </h5>
                                <ul style={{
                                    paddingLeft: '1.5rem',
                                    marginBottom: '0.5rem'
                                }}>
                                    {selectedSuggestion.improvements.map((improvement, index) => (
                                        <li key={index} style={{
                                            marginBottom: '0.5rem',
                                            color: 'var(--text-color)',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'flex-start'
                                        }}>
                                            <span>{improvement}</span>
                                            <button
                                                onClick={() => copyToClipboard(improvement, index)}
                                                style={{
                                                    background: 'transparent',
                                                    border: 'none',
                                                    padding: '0.25rem',
                                                    marginLeft: '0.5rem',
                                                    cursor: 'pointer',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    opacity: copiedImprovement === index ? 1 : 0.6,
                                                    color: copiedImprovement === index ? 'var(--primary-color)' : 'inherit'
                                                }}
                                            >
                                                {copiedImprovement === index ? (
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M20 6L9 17l-5-5"></path>
                                                    </svg>
                                                ) : (
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                                        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"></path>
                                                    </svg>
                                                )}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <div style={{ padding: '0.5rem 0' }}>
                            <p style={{
                                marginBottom: '1rem',
                                fontSize: '0.9rem',
                                color: 'var(--text-color)',
                                opacity: 0.8
                            }}>
                                এই পরামর্শগুলি আপনার আইডিয়া উন্নত করতে সাহায্য করবে:
                            </p>

                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                                gap: '1rem',
                                marginBottom: '1rem'
                            }}>
                                {suggestions.map(suggestion => (
                                    <div
                                        key={suggestion.id}
                                        style={{
                                            background: 'var(--background-color)',
                                            borderRadius: '0.5rem',
                                            padding: '1.25rem',
                                            border: '1px solid var(--card-border)',
                                            cursor: 'pointer',
                                            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                                        }}
                                        onClick={() => viewSuggestionDetails(suggestion)}
                                        onMouseOver={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                            e.currentTarget.style.boxShadow = '0 4px 12px var(--shadow-color)';
                                        }}
                                        onMouseOut={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = 'none';
                                        }}
                                    >
                                        <h4 style={{
                                            fontSize: '1rem',
                                            fontWeight: '600',
                                            marginBottom: '0.75rem',
                                            color: 'var(--primary-color)'
                                        }}>
                                            {suggestion.title}
                                        </h4>
                                        <p style={{
                                            fontSize: '0.875rem',
                                            marginBottom: '1rem',
                                            opacity: 0.9
                                        }}>
                                            {suggestion.description.length > 100
                                                ? suggestion.description.substring(0, 100) + '...'
                                                : suggestion.description}
                                        </p>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'flex-end'
                                        }}>
                                            <span style={{
                                                fontSize: '0.75rem',
                                                color: 'var(--primary-color)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.25rem'
                                            }}>
                                                বিস্তারিত দেখুন
                                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M5 12h14"></path>
                                                    <path d="M12 5l7 7-7 7"></path>
                                                </svg>
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => setSuggestions(null)}
                                style={{
                                    display: 'block',
                                    margin: '0 auto',
                                    background: 'transparent',
                                    border: '1px solid var(--primary-color)',
                                    color: 'var(--primary-color)',
                                    borderRadius: '0.375rem',
                                    padding: '0.5rem 1rem',
                                    fontSize: '0.875rem',
                                    cursor: 'pointer'
                                }}
                            >
                                নতুন পরামর্শ তৈরি করুন
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
