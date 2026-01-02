'use client';

import { useState } from 'react';
import Link from 'next/link';

interface VisitedCity {
    id: string;
    city: string;
    firstYear?: number;
    createdAt: string;
    _count?: {
        spots: number;
    };
}

interface MyCityCardProps {
    city: VisitedCity;
    onDelete?: (cityId: string) => void;
    onLogSpot?: (cityId: string, cityName: string) => void;
    className?: string;
}

export default function MyCityCard({ city, onDelete, onLogSpot, className = '' }: MyCityCardProps) {
    const [isDeleting, setIsDeleting] = useState(false);
    const [showActions, setShowActions] = useState(false);
    const [showSpots, setShowSpots] = useState(false);
    const [spots, setSpots] = useState<any[]>([]);
    const [spotsLoading, setSpotsLoading] = useState(false);
    const [spotsPage, setSpotsPage] = useState(1);
    const [hasMoreSpots, setHasMoreSpots] = useState(false);

    const SPOTS_PER_PAGE = 6;

    // Extract city and country from the full city string
    const [cityName, country] = city.city.includes(',')
        ? city.city.split(',').map(s => s.trim())
        : [city.city, ''];

    const handleDelete = async () => {
        if (!confirm(`Are you sure you want to remove ${city.city}?`)) return;

        setIsDeleting(true);
        try {
            const response = await fetch(`/api/user/visited-cities?id=${city.id}`, {
                method: 'DELETE',
            });

            if (response.ok && onDelete) {
                onDelete(city.id);
            } else {
                console.error('Failed to delete city');
            }
        } catch (error) {
            console.error('Error deleting city:', error);
        } finally {
            setIsDeleting(false);
        }
    };

    const handleLogSpot = () => {
        if (onLogSpot) {
            onLogSpot(city.id, city.city);
        }
    };

    const spotsCount = city._count?.spots || 0;

    const fetchSpots = async (page = 1, reset = false) => {
        setSpotsLoading(true);
        try {
            const response = await fetch(`/api/spots?cityId=${city.id}&page=${page}&limit=${SPOTS_PER_PAGE}`);
            if (response.ok) {
                const data = await response.json();
                if (reset) {
                    setSpots(data.spots);
                } else {
                    setSpots(prev => [...prev, ...data.spots]);
                }
                setHasMoreSpots(data.hasMore);
                setSpotsPage(page);
            }
        } catch (error) {
            console.error('Error fetching spots:', error);
        } finally {
            setSpotsLoading(false);
        }
    };

    const handleToggleSpots = () => {
        if (!showSpots && spotsCount > 0) {
            fetchSpots(1, true);
        }
        setShowSpots(!showSpots);
    };

    const handleLoadMoreSpots = () => {
        fetchSpots(spotsPage + 1, false);
    };

    return (
        <div
            className={`group relative bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden ${className}`}
            onMouseEnter={() => setShowActions(true)}
            onMouseLeave={() => setShowActions(false)}
        >
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            {/* Content */}
            <div className="relative p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-sm">
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-1">{cityName}</h3>
                            {country && (
                                <p className="text-sm text-gray-600">{country}</p>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        {/* Added Date */}
                        <span className="text-xs text-gray-500">
                            Added {new Date(city.createdAt).toLocaleDateString()}
                        </span>

                        {/* Actions Menu */}
                        <div className={`flex items-center gap-2 transition-all duration-200 ${showActions ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}`}>
                            <button
                                onClick={handleDelete}
                                disabled={isDeleting}
                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 disabled:opacity-50"
                                title="Remove city"
                            >
                                {isDeleting ? (
                                    <div className="animate-spin h-4 w-4 border-2 border-gray-300 border-t-red-500 rounded-full"></div>
                                ) : (
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-6">
                    {city.firstYear && (
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-900">First visited</p>
                                <p className="text-xs text-gray-600">{city.firstYear}</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                    <button
                        onClick={handleLogSpot}
                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 flex items-center justify-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Log a Spot
                    </button>

                    <Link
                        href={`/cities/${encodeURIComponent(city.city.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}`}
                        className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200 flex items-center justify-center"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                    </Link>
                </div>

                {/* Spots Logged Section */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                    <button
                        onClick={handleToggleSpots}
                        disabled={spotsCount === 0}
                        className={`w-full flex items-center justify-between text-left p-2 rounded-lg transition-colors ${spotsCount > 0 ? 'hover:bg-gray-50 cursor-pointer' : 'cursor-default'
                            }`}
                    >
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-purple-100 rounded-lg flex items-center justify-center">
                                <svg className="w-3 h-3 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-900">
                                    {spotsCount} spot{spotsCount !== 1 ? 's' : ''} logged
                                </p>
                                <p className="text-xs text-gray-500">
                                    {spotsCount > 0 ? 'Click to view' : 'No spots yet'}
                                </p>
                            </div>
                        </div>
                        {spotsCount > 0 && (
                            <svg
                                className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${showSpots ? 'rotate-180' : ''}`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Expandable Spots Section */}
                {showSpots && spotsCount > 0 && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between mb-3">
                            <h4 className="text-sm font-semibold text-gray-900">Your Spots</h4>
                            <span className="text-xs text-gray-500">{spotsCount} total</span>
                        </div>

                        {spotsLoading && spots.length === 0 ? (
                            <div className="space-y-3">
                                {[...Array(3)].map((_, i) => (
                                    <div key={i} className="animate-pulse">
                                        <div className="flex items-start gap-3">
                                            <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
                                            <div className="flex-1">
                                                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-3 max-h-80 overflow-y-auto">
                                {spots.map((spot) => (
                                    <div key={spot.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <span className="text-white text-xs">
                                                {spot.category === 'FOOD' && '🥐'}
                                                {spot.category === 'WORK' && '💻'}
                                                {spot.category === 'DRINK' && '🍸'}
                                                {spot.category === 'PARTY' && '🎉'}
                                                {spot.category === 'CHILL' && '🌿'}
                                                {spot.category === 'BODY' && '🧘'}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1 min-w-0">
                                                    <h5 className="text-sm font-medium text-gray-900 truncate">{spot.name}</h5>
                                                    {spot.location && (
                                                        <p className="text-xs text-gray-600 truncate">{spot.location}</p>
                                                    )}

                                                    {/* Links */}
                                                    {(spot.googleMapsUrl || spot.instagramUrl || spot.websiteUrl) && (
                                                        <div className="flex gap-1 mt-1">
                                                            {spot.googleMapsUrl && (
                                                                <a
                                                                    href={spot.googleMapsUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-red-50 text-red-600 rounded text-xs hover:bg-red-100 transition-colors"
                                                                >
                                                                    <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24">
                                                                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                                                    </svg>
                                                                    Maps
                                                                </a>
                                                            )}
                                                            {spot.instagramUrl && (
                                                                <a
                                                                    href={spot.instagramUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-pink-50 text-pink-600 rounded text-xs hover:bg-pink-100 transition-colors"
                                                                >
                                                                    <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24">
                                                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.40s-.644-1.44-1.439-1.44z" />
                                                                    </svg>
                                                                    IG
                                                                </a>
                                                            )}
                                                            {spot.websiteUrl && (
                                                                <a
                                                                    href={spot.websiteUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded text-xs hover:bg-blue-100 transition-colors"
                                                                >
                                                                    <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9" />
                                                                    </svg>
                                                                    Web
                                                                </a>
                                                            )}
                                                        </div>
                                                    )}

                                                    {/* Notes */}
                                                    {spot.notes.length > 0 && (
                                                        <div className="flex flex-wrap gap-1 mt-1">
                                                            {spot.notes.slice(0, 2).map((note: string, index: number) => (
                                                                <span
                                                                    key={index}
                                                                    className="inline-block px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded text-xs"
                                                                >
                                                                    {note}
                                                                </span>
                                                            ))}
                                                            {spot.notes.length > 2 && (
                                                                <span className="text-xs text-gray-500">+{spot.notes.length - 2} more</span>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                                <span className="text-xs text-gray-400 ml-2">
                                                    {new Date(spot.createdAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {/* Load More Button */}
                                {hasMoreSpots && (
                                    <div className="text-center pt-2">
                                        <button
                                            onClick={handleLoadMoreSpots}
                                            disabled={spotsLoading}
                                            className="text-sm text-purple-600 hover:text-purple-700 font-medium disabled:opacity-50 flex items-center gap-1 mx-auto"
                                        >
                                            {spotsLoading ? (
                                                <>
                                                    <div className="animate-spin h-3 w-3 border border-purple-600 border-t-transparent rounded-full"></div>
                                                    Loading...
                                                </>
                                            ) : (
                                                <>
                                                    Load more spots
                                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </>
                                            )}
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}