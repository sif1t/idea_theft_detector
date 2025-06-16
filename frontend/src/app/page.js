"use client";

import React, { useState, useEffect } from "react";
import Footer from "../components/Footer";
import SidebarLayout from "../components/SidebarLayout";
import AdvancedSearch from "../components/AdvancedSearch";
import AiSuggestions from "../components/AiSuggestions";
import GlobalIdeaHeatmap from "../components/GlobalIdeaHeatmap";
import IdeaCertificateGenerator from "../components/IdeaCertificateGenerator";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [isMobileView, setIsMobileView] = useState(false);

  // Check for mobile view
  useEffect(() => {
    const checkMobileView = () => {
      setIsMobileView(window.innerWidth < 768);
    };

    // Set initial value
    checkMobileView();

    // Add event listener for window resize
    window.addEventListener('resize', checkMobileView);

    // Cleanup
    return () => window.removeEventListener('resize', checkMobileView);
  }, []);

  // Load history from localStorage or Firebase based on authentication status
  const { currentUser } = useAuth();

  // Load history on first render or when authentication state changes
  useEffect(() => {
    // If user is logged in, we could fetch history from Firebase
    // For this implementation, we'll still use localStorage but could be extended
    const savedHistory = localStorage.getItem('ideaHistory');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Error parsing saved history:', e);
        setHistory([]);
      }
    }
  }, [currentUser]);

  // Save idea to history when result is received
  useEffect(() => {
    if (result && idea) {
      // Create new history item
      const newHistoryItem = {
        idea,
        similarity: result.similarity,
        timestamp: new Date().toISOString()
      };

      // Add to history (preventing duplicates)
      const updatedHistory = [
        newHistoryItem,
        ...history.filter(item => item.idea !== idea)
      ].slice(0, 20); // Keep only last 20 items

      // Update state and localStorage
      setHistory(updatedHistory);
      localStorage.setItem('ideaHistory', JSON.stringify(updatedHistory));
    }
  }, [result]);

  // Handle idea selection from history
  const handleSelectIdea = (selectedIdea) => {
    setIdea(selectedIdea);
    // Scroll to textarea for better UX
    const textarea = document.querySelector('textarea');
    if (textarea) {
      textarea.focus();
    }
  };

  const checkIdea = async () => {
    if (!idea.trim()) {
      alert("দয়া করে আইডিয়া লিখুন");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8000/check_idea", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea }),
      });

      if (!response.ok) {
        throw new Error("API তে সমস্যা হয়েছে");
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert("এরর হয়েছে: " + error.message);
    }
    setLoading(false);
  };

  return (
    <SidebarLayout
      history={history}
      setHistory={setHistory}
      onSelectIdea={handleSelectIdea}
    >
      <div className="gradient-bg flex flex-col" style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-mid), var(--gradient-end))"
      }}>
        <main
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
        >
          <div
            className="glass-card"
            style={{
              width: "100%",
              maxWidth: "42rem",
              padding: "2rem",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "1.5rem",
              }}
            >
              <div
                style={{
                  background: "linear-gradient(90deg, var(--primary-color), var(--secondary-color))",
                  padding: "0.25rem",
                  borderRadius: "50%",
                }}
              >
                <div
                  style={{
                    background: "var(--card-bg)",
                    borderRadius: "50%",
                    padding: "0.5rem",
                  }}
                >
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
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <h1
              className="gradient-text text-center"
              style={{
                fontWeight: "bold",
                fontSize: "1.875rem",
                marginBottom: "0.5rem",
                background: "linear-gradient(90deg, var(--primary-color), var(--accent-color), var(--secondary-color))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              ভাবনা চুরি শনাক্তকারী
            </h1>
            <p
              className="text-center"
              style={{ color: "var(--text-light)", opacity: 0.8, marginBottom: "1.5rem" }}
            >
              আপনার আইডিয়া কতটা অরিজিনাল তা জানুন
            </p>

            <div
              style={{
                background: "var(--card-bg)",
                padding: "1rem",
                borderRadius: "0.5rem",
                border: "1px solid var(--card-border)",
                marginBottom: "1rem",
              }}
            >
              <textarea
                rows={6}
                style={{
                  width: "100%",
                  padding: "1rem",
                  fontSize: "1rem",
                  border: "1px solid var(--card-border)",
                  borderRadius: "0.375rem",
                  outline: "none",
                  background: "var(--card-bg)",
                  color: "var(--text-color)",
                  boxShadow: "inset 0 2px 4px 0 var(--shadow-color)",
                }}
                placeholder="আপনার ইউনিক আইডিয়া এখানে লিখুন..."
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
              />
            </div>

            <button
              onClick={checkIdea}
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
                  জাচাই চলছে...
                </>
              ) : (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ height: "1.25rem", width: "1.25rem" }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  চেক করুন
                </>
              )}
            </button>

            {result && (
              <div
                style={{
                  marginTop: "2rem",
                  background: "var(--card-bg)",
                  borderRadius: "0.5rem",
                  padding: "1.5rem",
                  boxShadow: "0 4px 6px -1px var(--shadow-color)",
                  border: "1px solid var(--card-border)",
                  color: "var(--text-color)"
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                  }}
                >
                  <h2
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: "600",
                      color: "var(--primary-color)",
                    }}
                  >
                    মিলের স্কোর:
                  </h2>
                  <div style={{ fontSize: "1.25rem", fontWeight: "700" }}>
                    <span
                      style={{
                        color:
                          result.similarity > 70
                            ? "#ef4444"
                            : result.similarity > 40
                              ? "#f59e0b"
                              : "#10b981",
                      }}
                    >
                      {result.similarity}%
                    </span>
                  </div>
                </div>

                <div
                  className="progress-bar-container"
                  style={{ marginBottom: "1rem" }}
                >
                  <div
                    className={
                      result.similarity > 70
                        ? "progress-bar progress-bar-danger"
                        : result.similarity > 40
                          ? "progress-bar progress-bar-warning"
                          : "progress-bar progress-bar-success"
                    }
                    style={{ width: `${result.similarity}%` }}
                  ></div>
                </div>

                {result.similarity > 70 && (
                  <div
                    style={{
                      background: "#fef2f2",
                      borderLeft: "4px solid #ef4444",
                      padding: "1rem",
                      marginBottom: "1rem",
                      borderRadius: "0.25rem",
                    }}
                  >
                    <div style={{ display: "flex" }}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        style={{
                          height: "1.5rem",
                          width: "1.5rem",
                          color: "#ef4444",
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
                      <p style={{ color: "#b91c1c", fontWeight: "600" }}>
                        সাবধান! অনেক মিল পাওয়া গেছে। হয়তো আগে কেউ করেছে।
                      </p>
                    </div>
                  </div>
                )}
                {result.similarity > 40 && result.similarity <= 70 && (
                  <div
                    style={{
                      background: "#fffbeb",
                      borderLeft: "4px solid #f59e0b",
                      padding: "1rem",
                      marginBottom: "1rem",
                      borderRadius: "0.25rem",
                    }}
                  >
                    <div style={{ display: "flex" }}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        style={{
                          height: "1.5rem",
                          width: "1.5rem",
                          color: "#f59e0b",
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
                      <p style={{ color: "#b45309", fontWeight: "600" }}>
                        আংশিক মিল আছে। আইডিয়া কিছুটা পরিবর্তন করা প্রয়োজন।
                      </p>
                    </div>
                  </div>
                )}
                {result.similarity <= 40 && (
                  <div
                    style={{
                      background: "#ecfdf5",
                      borderLeft: "4px solid #10b981",
                      padding: "1rem",
                      marginBottom: "1rem",
                      borderRadius: "0.25rem",
                    }}
                  >
                    <div style={{ display: "flex" }}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        style={{
                          height: "1.5rem",
                          width: "1.5rem",
                          color: "#10b981",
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
                      <p style={{ color: "#065f46", fontWeight: "600" }}>
                        চমৎকার! তোমার আইডিয়া বেশ ইউনিক।
                      </p>
                    </div>
                  </div>
                )}

                {/* Google search results in a more compact format */}
                <div style={{
                  marginTop: "1.5rem",
                  marginBottom: "1.5rem",
                  background: "var(--background-color)",
                  padding: "1rem",
                  borderRadius: "0.375rem",
                  border: "1px solid var(--card-border)",
                }}>
                  <h3
                    style={{
                      fontSize: "1.125rem",
                      fontWeight: "600",
                      color: "var(--primary-color)",
                      display: "flex",
                      alignItems: "center",
                      marginBottom: "0.75rem"
                    }}
                  >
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
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    Google সার্চ থেকে পাওয়া শিরোনাম:
                  </h3>
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: isMobileView ? "1fr" : "repeat(2, 1fr)",
                    gap: "0.75rem"
                  }}>
                    {result.titles.map((title, index) => (
                      <div
                        key={index}
                        style={{
                          color: "var(--text-color)",
                          padding: "0.5rem",
                          backgroundColor: "var(--card-bg)",
                          borderRadius: "0.25rem",
                          border: "1px solid var(--card-border)",
                          fontSize: "0.9rem",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",

                        }}
                      >
                        • {title}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Responsive grid layout with conditional columns */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: isMobileView ? "1fr" : "1fr 1fr",
                  gap: "1.5rem",
                  marginBottom: "1.5rem",
                  width: "100%"
                }}>
                  {/* Advanced Search */}
                  <div>
                    <AdvancedSearch searchQuery={idea} />
                  </div>

                  {/* AI Suggestions */}
                  <div>
                    <AiSuggestions idea={idea} similarity={result.similarity} />
                  </div>
                </div>

                {/* Second row with two more components */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: isMobileView ? "1fr" : "1fr 1fr",
                  gap: "1.5rem",
                  width: "100%"
                }}>
                  {/* Global Idea Heatmap */}
                  <div>
                    <GlobalIdeaHeatmap idea={idea} />
                  </div>

                  {/* Idea Certificate Generator */}
                  <div>
                    <IdeaCertificateGenerator idea={idea} similarity={result.similarity} timestamp={new Date().toISOString()} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </SidebarLayout>
  );
}
