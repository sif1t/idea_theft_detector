"use client";

import { useState, useEffect, useRef } from 'react';

export default function GlobalIdeaHeatmap({ idea }) {
    const [heatmapData, setHeatmapData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isExpanded, setIsExpanded] = useState(true);
    const [activeCountry, setActiveCountry] = useState(null);
    const mapRef = useRef(null);
    const [mapLoaded, setMapLoaded] = useState(false);

    // Toggle expanded state
    const toggleExpanded = () => {
        setIsExpanded(!isExpanded);

        // If we're expanding and don't have data yet, fetch it
        if (!isExpanded && !heatmapData && idea) {
            fetchHeatmapData();
        }
    };

    // Fetch heatmap data from API
    const fetchHeatmapData = async () => {
        if (!idea || loading) return;

        setLoading(true);
        try {
            const response = await fetch("http://localhost:8000/idea_heatmap", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    idea: idea
                }),
            });

            if (!response.ok) {
                throw new Error("API request failed");
            }

            const data = await response.json();
            setHeatmapData(data);
        } catch (error) {
            console.error("Error fetching heatmap data:", error);
        } finally {
            setLoading(false);
        }
    };

    // Load the map when the component mounts and data is available
    useEffect(() => {
        if (isExpanded && !heatmapData && idea) {
            fetchHeatmapData();
        }
    }, [idea, isExpanded]);

    // Initialize and update the map when data changes
    useEffect(() => {
        if (isExpanded && heatmapData && typeof window !== 'undefined') {            // Load the Google Maps script if it hasn't been loaded yet
            if (!window.google) {
                const script = document.createElement('script');
                // Replace with your actual Google Maps API key or use a placeholder
                // You should set up environment variables for API keys in production
                script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&libraries=visualization`;
                script.async = true;
                script.defer = true;
                script.onload = () => setMapLoaded(true);
                script.onerror = () => {
                    console.error("Google Maps API failed to load. Please check your API key.");
                    // We'll still set mapLoaded to handle the error gracefully in the UI
                    setMapLoaded(true);
                };
                document.head.appendChild(script);
            } else {
                setMapLoaded(true);
            }
        }
    }, [heatmapData, isExpanded]);

    // Initialize map when Google Maps is loaded
    useEffect(() => {
        if (mapLoaded && heatmapData && isExpanded) {
            initializeMap();
        }
    }, [mapLoaded, heatmapData, isExpanded]);    // Initialize the map with heatmap data
    const initializeMap = () => {
        if (!mapRef.current) return;

        // Check if Google Maps API is available
        if (!window.google || !window.google.maps) {
            console.error("Google Maps API not available");
            // Display fallback content instead of the map
            const fallbackElement = document.createElement('div');
            fallbackElement.style.height = '100%';
            fallbackElement.style.display = 'flex';
            fallbackElement.style.flexDirection = 'column';
            fallbackElement.style.justifyContent = 'center';
            fallbackElement.style.alignItems = 'center';
            fallbackElement.style.background = 'var(--background-color)';
            fallbackElement.style.color = 'var(--text-color)';
            fallbackElement.style.padding = '1rem';
            fallbackElement.style.textAlign = 'center';

            const errorTitle = document.createElement('p');
            errorTitle.style.fontWeight = 'bold';
            errorTitle.style.marginBottom = '0.5rem';
            errorTitle.textContent = 'Google Maps API কী সেট করা হয়নি';

            const errorMessage = document.createElement('p');
            errorMessage.style.fontSize = '0.875rem';
            errorMessage.style.marginBottom = '0.5rem';
            errorMessage.textContent = 'মানচিত্র দেখাতে আপনার নিজস্ব Google Maps API কী যোগ করুন';

            const errorInstructions = document.createElement('p');
            errorInstructions.style.fontSize = '0.75rem';
            errorInstructions.style.color = 'var(--text-light)';
            errorInstructions.textContent = 'src/components/GlobalIdeaHeatmap.js ফাইলে YOUR_GOOGLE_MAPS_API_KEY আপডেট করুন';

            fallbackElement.appendChild(errorTitle);
            fallbackElement.appendChild(errorMessage);
            fallbackElement.appendChild(errorInstructions);

            // Clear the map container and add fallback
            mapRef.current.innerHTML = '';
            mapRef.current.appendChild(fallbackElement);
            return;
        }

        const google = window.google;
        const map = new google.maps.Map(mapRef.current, {
            zoom: 2,
            center: { lat: 30, lng: 0 },
            mapTypeId: 'terrain',
            styles: [
                {
                    "elementType": "geometry",
                    "stylers": [{ "color": "#f5f5f5" }]
                },
                {
                    "elementType": "labels.icon",
                    "stylers": [{ "visibility": "off" }]
                },
                {
                    "elementType": "labels.text.fill",
                    "stylers": [{ "color": "#616161" }]
                },
                {
                    "elementType": "labels.text.stroke",
                    "stylers": [{ "color": "#f5f5f5" }]
                },
                {
                    "featureType": "administrative.land_parcel",
                    "stylers": [{ "visibility": "off" }]
                },
                {
                    "featureType": "administrative.land_parcel",
                    "elementType": "labels.text.fill",
                    "stylers": [{ "color": "#bdbdbd" }]
                },
                {
                    "featureType": "administrative.neighborhood",
                    "stylers": [{ "visibility": "off" }]
                },
                {
                    "featureType": "poi",
                    "elementType": "geometry",
                    "stylers": [{ "color": "#eeeeee" }]
                },
                {
                    "featureType": "poi",
                    "elementType": "labels.text",
                    "stylers": [{ "visibility": "off" }]
                },
                {
                    "featureType": "poi",
                    "elementType": "labels.text.fill",
                    "stylers": [{ "color": "#757575" }]
                },
                {
                    "featureType": "poi.park",
                    "elementType": "geometry",
                    "stylers": [{ "color": "#e5e5e5" }]
                },
                {
                    "featureType": "poi.park",
                    "elementType": "labels.text.fill",
                    "stylers": [{ "color": "#9e9e9e" }]
                },
                {
                    "featureType": "road",
                    "elementType": "geometry",
                    "stylers": [{ "color": "#ffffff" }]
                },
                {
                    "featureType": "road",
                    "elementType": "labels",
                    "stylers": [{ "visibility": "off" }]
                },
                {
                    "featureType": "road.arterial",
                    "elementType": "labels.text.fill",
                    "stylers": [{ "color": "#757575" }]
                },
                {
                    "featureType": "road.highway",
                    "elementType": "geometry",
                    "stylers": [{ "color": "#dadada" }]
                },
                {
                    "featureType": "road.highway",
                    "elementType": "labels.text.fill",
                    "stylers": [{ "color": "#616161" }]
                },
                {
                    "featureType": "road.local",
                    "elementType": "labels.text.fill",
                    "stylers": [{ "color": "#9e9e9e" }]
                },
                {
                    "featureType": "transit.line",
                    "elementType": "geometry",
                    "stylers": [{ "color": "#e5e5e5" }]
                },
                {
                    "featureType": "transit.station",
                    "elementType": "geometry",
                    "stylers": [{ "color": "#eeeeee" }]
                },
                {
                    "featureType": "water",
                    "elementType": "geometry",
                    "stylers": [{ "color": "#c9c9c9" }]
                },
                {
                    "featureType": "water",
                    "elementType": "labels.text",
                    "stylers": [{ "visibility": "off" }]
                },
                {
                    "featureType": "water",
                    "elementType": "labels.text.fill",
                    "stylers": [{ "color": "#9e9e9e" }]
                }
            ]
        });

        // Create markers for each data point
        const markers = [];
        const infoWindows = [];

        heatmapData.heatmapData.forEach((point, index) => {
            const intensity = point.intensity;

            // Calculate color based on intensity (green to yellow to red)
            let color;
            if (intensity < 30) {
                color = "#10b981"; // Green
            } else if (intensity < 70) {
                color = "#f59e0b"; // Yellow/Orange
            } else {
                color = "#ef4444"; // Red
            }

            // Create the marker
            const marker = new google.maps.Marker({
                position: { lat: point.latitude, lng: point.longitude },
                map: map,
                title: point.country,
                icon: {
                    path: google.maps.SymbolPath.CIRCLE,
                    fillColor: color,
                    fillOpacity: 0.7,
                    strokeWeight: 1,
                    strokeColor: "#ffffff",
                    scale: Math.max(5, Math.min(15, intensity / 10 + 5)) // Size based on intensity
                },
                zIndex: intensity
            });

            // Create info window content
            const trendIcon = point.trend > 0
                ? '↑'
                : point.trend < 0
                    ? '↓'
                    : '→';

            const trendColor = point.trend > 0
                ? '#10b981'
                : point.trend < 0
                    ? '#ef4444'
                    : '#6b7280';

            const contentString = `
                <div style="padding: 10px; max-width: 250px;">
                    <h3 style="margin: 0 0 8px; font-size: 16px; color: #1f2937;">${point.country}</h3>
                    <div style="display: flex; margin-bottom: 6px; align-items: center; justify-content: space-between;">
                        <span style="font-size: 14px; color: #4b5563;">Search Volume:</span>
                        <span style="font-weight: 600; color: #1f2937;">${point.intensity}</span>
                    </div>
                    <div style="display: flex; margin-bottom: 6px; align-items: center; justify-content: space-between;">
                        <span style="font-size: 14px; color: #4b5563;">Trend:</span>
                        <span style="font-weight: 600; color: ${trendColor};">
                            ${point.trend}% ${trendIcon}
                        </span>
                    </div>
                    <div style="font-size: 12px; color: #6b7280; margin-top: 8px;">
                        Recent activity in ${point.locale.split('-')[1]}
                    </div>
                </div>
            `;

            const infoWindow = new google.maps.InfoWindow({
                content: contentString,
                disableAutoPan: true
            });

            marker.addListener('click', () => {
                // Close all other info windows
                infoWindows.forEach(iw => iw.close());

                // Open this info window
                infoWindow.open(map, marker);

                // Update active country
                setActiveCountry(point);
            });

            markers.push(marker);
            infoWindows.push(infoWindow);
        });
    };

    // Format date for display
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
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
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                        <line x1="2" y1="12" x2="22" y2="12"></line>
                    </svg>
                    আইডিয়ার বিশ্বব্যাপী হিটম্যাপ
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
                        আপনার আইডিয়া "{idea.length > 40 ? idea.substring(0, 40) + '...' : idea}" সম্পর্কে বিশ্বব্যাপী গবেষণা এবং আগ্রহের একটি লাইভ হিটম্যাপ।
                    </p>

                    {loading ? (
                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            padding: '2rem',
                            background: 'var(--background-color)',
                            borderRadius: '0.375rem',
                            marginBottom: '1rem'
                        }}>
                            <svg
                                style={{
                                    animation: 'spin 1s linear infinite',
                                    height: '2rem',
                                    width: '2rem',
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
                    ) : heatmapData ? (
                        <div>
                            {/* Stats summary */}
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                                gap: '1rem',
                                marginBottom: '1rem'
                            }}>
                                <div style={{
                                    background: 'var(--background-color)',
                                    borderRadius: '0.375rem',
                                    padding: '0.75rem',
                                    border: '1px solid var(--card-border)'
                                }}>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', margin: '0 0 0.25rem 0' }}>
                                        মোট দেশ
                                    </p>
                                    <p style={{ fontSize: '1.25rem', fontWeight: '600', margin: 0, color: 'var(--primary-color)' }}>
                                        {heatmapData.stats.totalCountries}
                                    </p>
                                </div>
                                <div style={{
                                    background: 'var(--background-color)',
                                    borderRadius: '0.375rem',
                                    padding: '0.75rem',
                                    border: '1px solid var(--card-border)'
                                }}>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', margin: '0 0 0.25rem 0' }}>
                                        মোট অনুসন্ধান
                                    </p>
                                    <p style={{ fontSize: '1.25rem', fontWeight: '600', margin: 0, color: 'var(--primary-color)' }}>
                                        {heatmapData.stats.totalSearches}
                                    </p>
                                </div>
                                <div style={{
                                    background: 'var(--background-color)',
                                    borderRadius: '0.375rem',
                                    padding: '0.75rem',
                                    border: '1px solid var(--card-border)'
                                }}>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', margin: '0 0 0.25rem 0' }}>
                                        শীর্ষ দেশ
                                    </p>
                                    <p style={{ fontSize: '1.125rem', fontWeight: '600', margin: 0, color: 'var(--primary-color)' }}>
                                        {heatmapData.stats.topCountry}
                                    </p>
                                </div>
                                <div style={{
                                    background: 'var(--background-color)',
                                    borderRadius: '0.375rem',
                                    padding: '0.75rem',
                                    border: '1px solid var(--card-border)'
                                }}>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', margin: '0 0 0.25rem 0' }}>
                                        গড় প্রবণতা
                                    </p>
                                    <p style={{
                                        fontSize: '1.25rem',
                                        fontWeight: '600',
                                        margin: 0,
                                        color: heatmapData.stats.averageTrend > 0
                                            ? '#10b981'
                                            : heatmapData.stats.averageTrend < 0
                                                ? '#ef4444'
                                                : 'var(--text-color)'
                                    }}>
                                        {heatmapData.stats.averageTrend}%
                                        {heatmapData.stats.averageTrend > 0 ? ' ↑' : heatmapData.stats.averageTrend < 0 ? ' ↓' : ''}
                                    </p>
                                </div>
                            </div>

                            {/* Map */}
                            <div style={{
                                height: '300px',
                                marginBottom: '1rem',
                                borderRadius: '0.375rem',
                                overflow: 'hidden',
                                border: '1px solid var(--card-border)'
                            }} ref={mapRef}>
                                {!mapLoaded && (
                                    <div style={{
                                        height: '100%',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        background: 'var(--background-color)',
                                        color: 'var(--text-light)'
                                    }}>
                                        <p>Loading map...</p>
                                    </div>
                                )}
                            </div>

                            {/* Country list */}
                            <div style={{
                                background: 'var(--background-color)',
                                borderRadius: '0.375rem',
                                border: '1px solid var(--card-border)',
                                maxHeight: '200px',
                                overflowY: 'auto'
                            }}>
                                <table style={{
                                    width: '100%',
                                    borderCollapse: 'collapse',
                                    fontSize: '0.875rem'
                                }}>
                                    <thead style={{
                                        position: 'sticky',
                                        top: 0,
                                        background: 'var(--card-bg)',
                                        zIndex: 1
                                    }}>
                                        <tr>
                                            <th style={{
                                                padding: '0.5rem',
                                                textAlign: 'left',
                                                borderBottom: '1px solid var(--card-border)'
                                            }}>দেশ</th>
                                            <th style={{
                                                padding: '0.5rem',
                                                textAlign: 'center',
                                                borderBottom: '1px solid var(--card-border)'
                                            }}>অনুসন্ধান</th>
                                            <th style={{
                                                padding: '0.5rem',
                                                textAlign: 'center',
                                                borderBottom: '1px solid var(--card-border)'
                                            }}>প্রবণতা</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {heatmapData.heatmapData.map((country, index) => (
                                            <tr
                                                key={index}
                                                style={{
                                                    background: activeCountry?.country === country.country ? 'rgba(var(--primary-rgb), 0.1)' : 'transparent',
                                                    cursor: 'pointer'
                                                }}
                                                onClick={() => setActiveCountry(country)}
                                            >
                                                <td style={{
                                                    padding: '0.5rem',
                                                    borderBottom: '1px solid var(--card-border)',
                                                    fontWeight: activeCountry?.country === country.country ? '600' : 'normal',
                                                    color: activeCountry?.country === country.country ? 'var(--primary-color)' : 'var(--text-color)'
                                                }}>{country.country}</td>
                                                <td style={{
                                                    padding: '0.5rem',
                                                    textAlign: 'center',
                                                    borderBottom: '1px solid var(--card-border)'
                                                }}>{country.intensity}</td>
                                                <td style={{
                                                    padding: '0.5rem',
                                                    textAlign: 'center',
                                                    borderBottom: '1px solid var(--card-border)',
                                                    color: country.trend > 0
                                                        ? '#10b981'
                                                        : country.trend < 0
                                                            ? '#ef4444'
                                                            : 'var(--text-color)'
                                                }}>
                                                    {country.trend}%
                                                    {country.trend > 0 ? ' ↑' : country.trend < 0 ? ' ↓' : ''}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Selected country details */}
                            {activeCountry && (
                                <div style={{
                                    marginTop: '1rem',
                                    background: 'var(--background-color)',
                                    borderRadius: '0.375rem',
                                    padding: '0.75rem',
                                    border: '1px solid var(--card-border)'
                                }}>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: '0.5rem'
                                    }}>
                                        <h4 style={{
                                            margin: 0,
                                            fontSize: '1rem',
                                            fontWeight: '600',
                                            color: 'var(--primary-color)'
                                        }}>{activeCountry.country} ({activeCountry.countryCode})</h4>
                                        <span style={{
                                            fontSize: '0.75rem',
                                            color: 'var(--text-light)'
                                        }}>Locale: {activeCountry.locale}</span>
                                    </div>
                                    <div style={{
                                        display: 'flex',
                                        gap: '1rem',
                                        marginBottom: '0.5rem'
                                    }}>
                                        <div>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Search Volume: </span>
                                            <span style={{ fontWeight: '600' }}>{activeCountry.intensity}</span>
                                        </div>
                                        <div>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Trend: </span>
                                            <span style={{
                                                fontWeight: '600',
                                                color: activeCountry.trend > 0
                                                    ? '#10b981'
                                                    : activeCountry.trend < 0
                                                        ? '#ef4444'
                                                        : 'var(--text-color)'
                                            }}>
                                                {activeCountry.trend}%
                                                {activeCountry.trend > 0 ? ' ↑' : activeCountry.trend < 0 ? ' ↓' : ''}
                                            </span>
                                        </div>
                                    </div>
                                    <div>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Recent searches: </span>
                                        <div style={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            gap: '0.5rem',
                                            marginTop: '0.25rem'
                                        }}>
                                            {activeCountry.recentSearches.map((search, index) => (
                                                <span key={index} style={{
                                                    fontSize: '0.75rem',
                                                    background: 'var(--card-bg)',
                                                    padding: '0.25rem 0.5rem',
                                                    borderRadius: '0.25rem',
                                                    border: '1px solid var(--card-border)'
                                                }}>{formatDate(search)}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div style={{
                                marginTop: '1rem',
                                fontSize: '0.75rem',
                                color: 'var(--text-light)',
                                textAlign: 'center'
                            }}>
                                <p style={{ margin: 0 }}>
                                    * এই তথ্য হল সিমুলেটেড এবং শিক্ষামূলক উদ্দেশ্যে। বাস্তব বিশ্বব্যাপী ডেটার জন্য একটি উপযুক্ত মার্কেট রিসার্চ টুল ব্যবহার করুন।
                                </p>
                                <p style={{ margin: '0.5rem 0 0 0', color: '#ef4444' }}>
                                    * Google Maps API ব্যবহার করতে GlobalIdeaHeatmap.js ফাইলে আপনার API কী যোগ করুন。
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div style={{
                            textAlign: 'center',
                            padding: '2rem',
                            background: 'var(--background-color)',
                            borderRadius: '0.375rem',
                            color: 'var(--text-light)'
                        }}>
                            <p style={{ marginBottom: '1rem' }}>আপনার আইডিয়ার বিশ্বব্যাপী হিটম্যাপ দেখতে নীচের বাটনে ক্লিক করুন</p>
                            <button
                                onClick={fetchHeatmapData}
                                style={{
                                    background: 'var(--primary-color)',
                                    color: 'white',
                                    border: 'none',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '0.375rem',
                                    cursor: 'pointer',
                                    fontWeight: '500',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    margin: '0 auto'
                                }}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                                    <line x1="2" y1="12" x2="22" y2="12"></line>
                                </svg>
                                হিটম্যাপ লোড করুন
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
