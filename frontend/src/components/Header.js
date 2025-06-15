"use client";

import React from 'react';
import DarkModeToggle from './DarkModeToggle';
import History from './History';

export default function Header({ onSelectIdea, history, setHistory }) {
    return (<header style={{
        width: "100%",
        padding: "1rem 0",
        backgroundColor: "rgba(var(--card-bg-rgb), 0.1)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--card-border)"
    }}>
        <div style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
        }}>
            <div style={{ display: "flex", alignItems: "center" }}>                    <div style={{
                background: "linear-gradient(90deg, var(--primary-color), var(--secondary-color))",
                padding: "0.25rem",
                borderRadius: "50%",
                marginRight: "0.5rem"
            }}>
                <div style={{
                    background: "var(--card-bg)",
                    borderRadius: "50%",
                    padding: "0.25rem"
                }}>
                    <svg xmlns="http://www.w3.org/2000/svg" style={{ height: "1.25rem", width: "1.25rem", color: "var(--primary-color)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                </div>
            </div>                    <h1 style={{
                fontWeight: "bold",
                fontSize: "1.25rem",
                color: "var(--text-light)"
            }}>ভাবনা চুরি শনাক্তকারী</h1>
            </div>                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                <nav>
                    <ul style={{ display: "flex", gap: "1.5rem" }}>
                        <li>                                <a href="#" style={{
                            color: "var(--text-light)",
                            textDecoration: "none",
                            transition: "color 0.3s ease"
                        }} onMouseOver={(e) => e.target.style.color = "var(--accent-color)"}
                            onMouseOut={(e) => e.target.style.color = "var(--text-light)"}>
                            হোম
                        </a>
                        </li>
                        <li>                                <a href="#" style={{
                            color: "var(--text-light)",
                            textDecoration: "none",
                            transition: "color 0.3s ease"
                        }} onMouseOver={(e) => e.target.style.color = "var(--accent-color)"}
                            onMouseOut={(e) => e.target.style.color = "var(--text-light)"}>
                            আমাদের সম্পর্কে
                        </a>
                        </li>
                    </ul>
                </nav>
                <History onSelectIdea={onSelectIdea} externalHistory={history} setExternalHistory={setHistory} />
                <DarkModeToggle />
            </div>
        </div>
    </header>
    );
}
