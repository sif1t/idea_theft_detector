"use client";

import { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function IdeaCertificateGenerator({ idea, similarity, timestamp }) {
    const [isExpanded, setIsExpanded] = useState(true);
    const [isGenerating, setIsGenerating] = useState(false);
    const [certificateData, setCertificateData] = useState(null);
    const certificateRef = useRef(null);

    // Generate a unique certificate ID based on the idea and timestamp
    const generateCertificateId = () => {
        const dateStr = new Date().toISOString().replace(/[-:.]/g, '').substring(0, 14);
        const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase();
        return `ITC-${dateStr}-${randomStr}`;
    };

    // Format date for display
    const formatDate = (dateString) => {
        const date = new Date(dateString || new Date());
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Toggle expanded state
    const toggleExpanded = () => {
        setIsExpanded(!isExpanded);
    };

    // Generate certificate data
    const generateCertificate = async () => {
        setIsGenerating(true);

        // Calculate uniqueness level based on similarity
        let uniquenessLevel = "Highly Unique";
        let uniquenessDescription = "This idea appears to be highly original with minimal similarity to existing concepts.";

        if (similarity > 70) {
            uniquenessLevel = "Somewhat Similar";
            uniquenessDescription = "This idea has significant similarities with existing concepts but may have unique elements.";
        } else if (similarity > 40) {
            uniquenessLevel = "Moderately Unique";
            uniquenessDescription = "This idea has some similarities with existing concepts but includes original components.";
        }

        // Create certificate data
        const certificateId = generateCertificateId();
        const generatedTimestamp = new Date().toISOString();
        const expiryDate = new Date();
        expiryDate.setFullYear(expiryDate.getFullYear() + 1);

        const newCertificateData = {
            id: certificateId,
            idea: idea,
            creatorName: "Anonymous Creator", // Could be customized in a future version
            timestamp: timestamp || generatedTimestamp,
            generated: generatedTimestamp,
            expiry: expiryDate.toISOString(),
            similarity: similarity,
            uniquenessLevel: uniquenessLevel,
            uniquenessDescription: uniquenessDescription
        };

        setCertificateData(newCertificateData);

        // Add a small delay to ensure the certificate renders before capturing
        setTimeout(() => {
            setIsGenerating(false);
        }, 500);
    };

    // Download certificate as PDF
    const downloadCertificate = async () => {
        if (!certificateRef.current) return;

        try {
            setIsGenerating(true);

            // Capture the certificate as a canvas
            const canvas = await html2canvas(certificateRef.current, {
                scale: 2, // Higher scale for better quality
                useCORS: true,
                logging: false,
                backgroundColor: null
            });

            // Create PDF
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'mm',
                format: 'a4'
            });

            // Calculate dimensions to fit the image properly
            const imgWidth = 297; // A4 width in landscape (mm)
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            // Add the image to the PDF
            const imgData = canvas.toDataURL('image/png');
            pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

            // Download the PDF
            pdf.save(`Idea_Certificate_${certificateData.id}.pdf`);
        } catch (error) {
            console.error("Error generating PDF:", error);
            alert("Error generating PDF. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    // Download certificate as image
    const downloadAsImage = async () => {
        if (!certificateRef.current) return;

        try {
            setIsGenerating(true);

            // Capture the certificate as a canvas
            const canvas = await html2canvas(certificateRef.current, {
                scale: 2, // Higher scale for better quality
                useCORS: true,
                logging: false,
                backgroundColor: null
            });

            // Create a download link
            const link = document.createElement('a');
            link.download = `Idea_Certificate_${certificateData.id}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        } catch (error) {
            console.error("Error generating image:", error);
            alert("Error generating image. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    // Reset certificate to generate a new one
    const resetCertificate = () => {
        setCertificateData(null);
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
                        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path>
                        <path d="m9 12 2 2 4-4"></path>
                    </svg>
                    আইডিয়া মালিকানা সার্টিফিকেট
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
                    <p style={{
                        marginBottom: '1rem',
                        fontSize: '0.9rem',
                        color: 'var(--text-color)',
                        opacity: 0.8
                    }}>
                        আপনার আইডিয়ার একটি ডিজিটাল সার্টিফিকেট তৈরি করুন যা আপনার ধারণার মালিকানা প্রমাণ করতে সহায়তা করে।
                    </p>

                    {!certificateData ? (
                        <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                            <button
                                onClick={generateCertificate}
                                disabled={isGenerating}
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
                                    cursor: isGenerating ? 'wait' : 'pointer',
                                    transition: 'background 0.2s ease'
                                }}
                                onMouseOver={(e) => !isGenerating && (e.target.style.filter = 'brightness(110%)')}
                                onMouseOut={(e) => !isGenerating && (e.target.style.filter = 'brightness(100%)')}
                            >
                                {isGenerating ? (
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
                                        সার্টিফিকেট তৈরি হচ্ছে...
                                    </>
                                ) : (
                                    <>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path>
                                            <path d="m9 12 2 2 4-4"></path>
                                        </svg>
                                        সার্টিফিকেট তৈরি করুন
                                    </>
                                )}
                            </button>
                        </div>
                    ) : (
                        <div>
                            {/* Certificate Preview */}
                            <div
                                ref={certificateRef}
                                style={{
                                    position: 'relative',
                                    width: '100%',
                                    aspectRatio: '1.414/1', // A4 landscape ratio
                                    marginBottom: '1.5rem',
                                    border: '1px solid var(--card-border)',
                                    borderRadius: '0.5rem',
                                    overflow: 'hidden',
                                    background: 'linear-gradient(135deg, rgba(var(--card-bg-rgb), 0.95), rgba(var(--card-bg-rgb), 0.8))',
                                    padding: '2rem',
                                    boxShadow: '0 4px 15px -1px var(--shadow-color)',
                                    color: 'var(--text-color)',
                                    fontFamily: 'serif'
                                }}
                            >
                                {/* Border decoration */}
                                <div style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    left: '1rem',
                                    right: '1rem',
                                    bottom: '1rem',
                                    border: '3px solid var(--primary-color)',
                                    borderRadius: '0.25rem',
                                    pointerEvents: 'none',
                                    zIndex: 1
                                }}></div>

                                {/* Certificate content */}
                                <div style={{
                                    position: 'relative',
                                    zIndex: 2,
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '1.5rem'
                                }}>
                                    {/* Header */}
                                    <div style={{
                                        textAlign: 'center',
                                        marginBottom: '1rem'
                                    }}>
                                        <h2 style={{
                                            fontSize: 'calc(1rem + 1vw)',
                                            fontWeight: 'bold',
                                            marginBottom: '0.5rem',
                                            color: 'var(--primary-color)',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.1em'
                                        }}>
                                            আইডিয়া মালিকানা সার্টিফিকেট
                                        </h2>
                                        <p style={{
                                            fontSize: 'calc(0.5rem + 0.5vw)',
                                            fontStyle: 'italic',
                                            marginBottom: '0.5rem'
                                        }}>
                                            CERTIFICATE OF IDEA OWNERSHIP
                                        </p>
                                        <div style={{
                                            width: '30%',
                                            height: '2px',
                                            background: 'var(--primary-color)',
                                            margin: '0.5rem auto'
                                        }}></div>
                                        <p style={{
                                            fontSize: 'calc(0.4rem + 0.4vw)',
                                            opacity: 0.8
                                        }}>
                                            Certificate ID: {certificateData.id}
                                        </p>
                                    </div>

                                    {/* Body */}
                                    <div style={{
                                        textAlign: 'center',
                                        flex: 1,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        width: '100%'
                                    }}>
                                        <p style={{
                                            fontSize: 'calc(0.5rem + 0.5vw)',
                                            marginBottom: '1rem'
                                        }}>
                                            This is to certify that
                                        </p>
                                        <h3 style={{
                                            fontSize: 'calc(0.7rem + 0.7vw)',
                                            fontWeight: 'bold',
                                            marginBottom: '1rem',
                                            color: 'var(--primary-color)'
                                        }}>
                                            {certificateData.creatorName}
                                        </h3>
                                        <p style={{
                                            fontSize: 'calc(0.5rem + 0.4vw)',
                                            marginBottom: '1rem'
                                        }}>
                                            is the creator of the following idea:
                                        </p>
                                        <div style={{
                                            padding: '1rem',
                                            margin: '0 auto 1rem',
                                            maxWidth: '80%',
                                            border: '1px solid var(--card-border)',
                                            borderRadius: '0.25rem',
                                            background: 'rgba(var(--card-bg-rgb), 0.5)'
                                        }}>
                                            <p style={{
                                                fontSize: 'calc(0.5rem + 0.5vw)',
                                                fontWeight: 'bold',
                                                fontStyle: 'italic'
                                            }}>
                                                "{certificateData.idea}"
                                            </p>
                                        </div>

                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'center',
                                            gap: '2rem',
                                            marginTop: '1rem',
                                            flexWrap: 'wrap'
                                        }}>
                                            <div style={{ textAlign: 'center' }}>
                                                <p style={{ fontSize: 'calc(0.4rem + 0.3vw)', opacity: 0.8 }}>Uniqueness Level</p>
                                                <p style={{
                                                    fontSize: 'calc(0.5rem + 0.4vw)',
                                                    fontWeight: 'bold',
                                                    color: similarity > 70 ? 'var(--error)' : similarity > 40 ? 'var(--warning)' : 'var(--success)'
                                                }}>
                                                    {certificateData.uniquenessLevel}
                                                </p>
                                            </div>
                                            <div style={{ textAlign: 'center' }}>
                                                <p style={{ fontSize: 'calc(0.4rem + 0.3vw)', opacity: 0.8 }}>Similarity Score</p>
                                                <p style={{
                                                    fontSize: 'calc(0.5rem + 0.4vw)',
                                                    fontWeight: 'bold',
                                                    color: similarity > 70 ? 'var(--error)' : similarity > 40 ? 'var(--warning)' : 'var(--success)'
                                                }}>
                                                    {certificateData.similarity}%
                                                </p>
                                            </div>
                                            <div style={{ textAlign: 'center' }}>
                                                <p style={{ fontSize: 'calc(0.4rem + 0.3vw)', opacity: 0.8 }}>Creation Date</p>
                                                <p style={{ fontSize: 'calc(0.5rem + 0.4vw)', fontWeight: 'bold' }}>
                                                    {formatDate(certificateData.timestamp).split(',')[0]}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Footer */}
                                    <div style={{
                                        width: '100%',
                                        marginTop: '1rem'
                                    }}>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'flex-end',
                                            marginTop: '1rem'
                                        }}>
                                            <div style={{ textAlign: 'left', flex: 1 }}>
                                                <p style={{ fontSize: 'calc(0.35rem + 0.3vw)', opacity: 0.7 }}>
                                                    Generated on {formatDate(certificateData.generated)}
                                                </p>
                                                <p style={{ fontSize: 'calc(0.35rem + 0.3vw)', opacity: 0.7 }}>
                                                    Valid until {formatDate(certificateData.expiry).split(',')[0]}
                                                </p>
                                            </div>
                                            <div style={{
                                                flex: 1,
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.5rem'
                                            }}>
                                                <div style={{
                                                    width: '100px',
                                                    height: '100px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    border: '2px solid var(--primary-color)',
                                                    borderRadius: '50%',
                                                    margin: '0 auto'
                                                }}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path>
                                                        <path d="m9 12 2 2 4-4"></path>
                                                    </svg>
                                                </div>
                                                <p style={{ fontSize: 'calc(0.4rem + 0.3vw)', opacity: 0.8 }}>
                                                    ভাবনা চুরি শনাক্তকারী
                                                </p>
                                            </div>
                                            <div style={{ textAlign: 'right', flex: 1 }}>
                                                <p style={{ fontSize: 'calc(0.35rem + 0.3vw)', opacity: 0.7 }}>
                                                    Powered by Idea Theft Detector
                                                </p>
                                                <p style={{ fontSize: 'calc(0.35rem + 0.3vw)', opacity: 0.7 }}>
                                                    Verify at: ideatheftdetector.com/verify
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Watermark */}
                                <div style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%) rotate(-45deg)',
                                    fontSize: 'calc(1rem + 3vw)',
                                    opacity: 0.05,
                                    fontWeight: 'bold',
                                    color: 'var(--primary-color)',
                                    whiteSpace: 'nowrap',
                                    pointerEvents: 'none',
                                    zIndex: 1
                                }}>
                                    IDEA THEFT DETECTOR
                                </div>
                            </div>

                            {/* Action buttons */}
                            <div style={{
                                display: 'flex',
                                justifyContent: 'center',
                                gap: '1rem',
                                marginTop: '1rem',
                                flexWrap: 'wrap'
                            }}>
                                <button
                                    onClick={downloadCertificate}
                                    disabled={isGenerating}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        padding: '0.75rem 1.25rem',
                                        background: 'var(--primary-color)',
                                        color: 'white',
                                        borderRadius: '0.375rem',
                                        border: 'none',
                                        fontWeight: '500',
                                        cursor: isGenerating ? 'wait' : 'pointer',
                                        transition: 'background 0.2s ease'
                                    }}
                                    onMouseOver={(e) => !isGenerating && (e.target.style.filter = 'brightness(110%)')}
                                    onMouseOut={(e) => !isGenerating && (e.target.style.filter = 'brightness(100%)')}
                                >
                                    {isGenerating ? (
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
                                    ) : (
                                        <>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                                                <polyline points="14 2 14 8 20 8"></polyline>
                                            </svg>
                                            পিডিএফ হিসাবে ডাউনলোড করুন
                                        </>
                                    )}
                                </button>

                                <button
                                    onClick={downloadAsImage}
                                    disabled={isGenerating}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        padding: '0.75rem 1.25rem',
                                        background: 'transparent',
                                        color: 'var(--primary-color)',
                                        borderRadius: '0.375rem',
                                        border: '1px solid var(--primary-color)',
                                        fontWeight: '500',
                                        cursor: isGenerating ? 'wait' : 'pointer'
                                    }}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                        <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                        <polyline points="21 15 16 10 5 21"></polyline>
                                    </svg>
                                    ছবি হিসেবে ডাউনলোড করুন
                                </button>

                                <button
                                    onClick={resetCertificate}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        padding: '0.75rem 1.25rem',
                                        background: 'transparent',
                                        color: 'var(--text-color)',
                                        borderRadius: '0.375rem',
                                        border: '1px solid var(--card-border)',
                                        fontWeight: '500',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 2v6h6"></path>
                                        <path d="M3 13a9 9 0 1 0 3-7.7L3 8"></path>
                                    </svg>
                                    নতুন সার্টিফিকেট তৈরি করুন
                                </button>
                            </div>

                            {/* Disclaimer */}
                            <div style={{
                                marginTop: '1.5rem',
                                padding: '0.75rem',
                                background: 'rgba(var(--card-bg-rgb), 0.5)',
                                borderRadius: '0.375rem',
                                border: '1px solid var(--card-border)',
                                fontSize: '0.75rem',
                                opacity: 0.8
                            }}>
                                <p style={{ marginBottom: '0.5rem' }}>
                                    <strong>বিঃদ্রঃ:</strong> এই সার্টিফিকেটটি শুধুমাত্র আপনার আইডিয়ার অস্তিত্ব এবং তারিখ নথিভুক্ত করার জন্য একটি অনানুষ্ঠানিক প্রমাণপত্র।
                                    এটি আইনি কপিরাইট বা পেটেন্ট প্রতিস্থাপন করে না। আইনি সুরক্ষার জন্য, অনুগ্রহ করে একজন আইনজীবীর সাথে পরামর্শ করুন।
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
