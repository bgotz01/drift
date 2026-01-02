'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

interface VisitedCity {
    id: string;
    city: string;
    firstYear?: number;
    createdAt: string;
}

interface Spot {
    id: string;
    name: string;
    location?: string;
    notes: string[];
    category: 'FOOD' | 'WORK' | 'FITNESS';
    conditions: string[];
    promoText?: string;
    address?: string;
    googleRating?: number;
    googleRatingCount?: number;
    googleMapsUrl?: string;
    instagramUrl?: string;
    websiteUrl?: string;
    createdAt: string;
    city: {
        city: string;
    };
}

interface DrifterProfile {
    id: string;
    name?: string;
    username?: string;
    currentCity?: string;
    bio?: string;
    firstSoloTrip?: string;
    longestStayPlace?: string;
    wantToVisit?: string;
    instagramHandle?: string;
    twitterHandle?: string;
    youtubeHandle?: string;
    websiteUrl?: string;
    createdAt: string;
    visitedCities: VisitedCity[];
    spots: Spot[];
    _count: {
        visitedCities: number;
        spots: number;
    };
}

export default function DrifterProfilePage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const params = useParams();
    const username = params.username as string;

    const [drifter, setDrifter] = useState<DrifterProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string>('');

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login');
        } else if (status === 'authenticated' && username) {
            fetchDrifterProfile();
        }
    }, [status, username, router]);

    const fetchDrifterProfile = async () => {
        try {
            const response = await fetch(`/api/drifter/${username}`);
            if (response.ok) {
                const data = await response.json();
                setDrifter(data);
            } else if (response.status === 404) {
                setError('Drifter not found');
            } else {
                setError('Failed to load profile');
            }
        } catch (error) {
            console.error('Error fetching drifter profile:', error);
            setError('An error occurred while loading the profile');
        } finally {
            setIsLoading(false);
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatJoinDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long'
        });
    };

    if (status === 'loading' || isLoading) {
        return (
            <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="animate-pulse">
                        {/* Header skeleton */}
                        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                            <div className="flex items-center gap-6 mb-6">
                                <div className="w-20 h-20 bg-gray-200 rounded-full"></div>
                                <div className="flex-1">
                                    <div className="h-8 bg-gray-200 rounded w-48 mb-2"></div>
                                    <div className="h-4 bg-gray-200 rounded w-32"></div>
                                </div>
                            </div>
                            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        </div>

                        {/* Content skeleton */}
                        <div className="grid gap-8 lg:grid-cols-2">
                            <div className="bg-white rounded-xl shadow-sm p-6">
                                <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
                                <div className="space-y-3">
                                    <div className="h-16 bg-gray-100 rounded-lg"></div>
                                    <div className="h-16 bg-gray-100 rounded-lg"></div>
                                </div>
                            </div>
                            <div className="bg-white rounded-xl shadow-sm p-6">
                                <div className="h-6 bg-gray-200 rounded w-24 mb-4"></div>
                                <div className="space-y-3">
                                    <div className="h-20 bg-gray-100 rounded-lg"></div>
                                    <div className="h-20 bg-gray-100 rounded-lg"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    if (status === 'unauthenticated') {
        return null;
    }

    if (error) {
        return (
            <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Profile Not Found</h1>
                        <p className="text-gray-600 mb-6">{error}</p>
                        <Link
                            href="/drifters"
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                        >
                            Back to Drifters
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    if (!drifter) {
        return null;
    }

    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Back Button */}
                <div className="mb-6">
                    <Link
                        href="/drifters"
                        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Drifters
                    </Link>
                </div>

                {/* Profile Header */}
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                    <div className="flex items-start gap-6 mb-6">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-2xl font-bold text-blue-700">
                                {drifter.name?.charAt(0) || drifter.username?.charAt(0) || '?'}
                            </span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                {drifter.name || drifter.username || 'Anonymous Drifter'}
                            </h1>
                            {drifter.username && drifter.name && (
                                <p className="text-lg text-gray-600 mb-2">@{drifter.username}</p>
                            )}
                            {drifter.currentCity && (
                                <div className="flex items-center gap-2 mb-4">
                                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span className="text-gray-600">{drifter.currentCity}</span>
                                </div>
                            )}

                            {/* Stats */}
                            <div className="flex items-center gap-6 mb-4">
                                <div className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    </svg>
                                    <span className="font-semibold text-gray-900">{drifter._count.visitedCities}</span>
                                    <span className="text-gray-600">cities</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span className="font-semibold text-gray-900">{drifter._count.spots}</span>
                                    <span className="text-gray-600">spots</span>
                                </div>
                                <div className="text-sm text-gray-500">
                                    Joined {formatJoinDate(drifter.createdAt)}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bio */}
                    {drifter.bio && (
                        <p className="text-gray-700 mb-6 text-lg leading-relaxed">{drifter.bio}</p>
                    )}

                    {/* Travel Background */}
                    {(drifter.firstSoloTrip || drifter.longestStayPlace || drifter.wantToVisit) && (
                        <div className="grid gap-4 md:grid-cols-3 mb-6">
                            {drifter.firstSoloTrip && (
                                <div className="bg-blue-50 rounded-lg p-4">
                                    <div className="text-sm font-medium text-blue-900 mb-1">First solo trip</div>
                                    <div className="text-blue-800">{drifter.firstSoloTrip}</div>
                                </div>
                            )}
                            {drifter.longestStayPlace && (
                                <div className="bg-green-50 rounded-lg p-4">
                                    <div className="text-sm font-medium text-green-900 mb-1">Longest stay</div>
                                    <div className="text-green-800">{drifter.longestStayPlace}</div>
                                </div>
                            )}
                            {drifter.wantToVisit && (
                                <div className="bg-purple-50 rounded-lg p-4">
                                    <div className="text-sm font-medium text-purple-900 mb-1">Wants to visit</div>
                                    <div className="text-purple-800">{drifter.wantToVisit}</div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Social Links */}
                    {(drifter.instagramHandle || drifter.twitterHandle || drifter.youtubeHandle || drifter.websiteUrl) && (
                        <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                            {drifter.instagramHandle && (
                                <a
                                    href={`https://instagram.com/${drifter.instagramHandle}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-gray-600 hover:text-pink-500 transition-colors"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                    Instagram
                                </a>
                            )}
                            {drifter.twitterHandle && (
                                <a
                                    href={`https://twitter.com/${drifter.twitterHandle}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-colors"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                    </svg>
                                    Twitter
                                </a>
                            )}
                            {drifter.youtubeHandle && (
                                <a
                                    href={`https://youtube.com/@${drifter.youtubeHandle}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                    </svg>
                                    YouTube
                                </a>
                            )}
                            {drifter.websiteUrl && (
                                <a
                                    href={drifter.websiteUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                    </svg>
                                    Website
                                </a>
                            )}
                        </div>
                    )}
                </div>

                {/* Content Grid */}
                <div className="grid gap-8 lg:grid-cols-2">
                    {/* Visited Cities */}
                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">Cities Visited</h2>
                        </div>

                        {drifter.visitedCities.length === 0 ? (
                            <div className="text-center py-8">
                                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    </svg>
                                </div>
                                <p className="text-gray-500 text-sm">No cities added yet</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {drifter.visitedCities.map((city) => (
                                    <div key={city.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                                                <svg className="w-3 h-3 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                </svg>
                                            </div>
                                            <span className="font-medium text-gray-900">{city.city}</span>
                                        </div>
                                        {city.firstYear && (
                                            <span className="text-xs font-medium text-blue-700 bg-blue-100 px-2 py-1 rounded-full">
                                                {city.firstYear}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Spots */}
                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">Logged Spots</h2>
                        </div>

                        {drifter.spots.length === 0 ? (
                            <div className="text-center py-8">
                                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <p className="text-gray-500 text-sm">No spots logged yet</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {drifter.spots.slice(0, 5).map((spot) => (
                                    <div key={spot.id} className="p-4 bg-gray-50 rounded-lg">
                                        <div className="flex items-start justify-between mb-2">
                                            <h4 className="font-medium text-gray-900">{spot.name}</h4>
                                            <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded-full">
                                                {spot.category.toLowerCase()}
                                            </span>
                                        </div>
                                        {spot.location && (
                                            <p className="text-sm text-gray-600 mb-2">{spot.location}</p>
                                        )}
                                        {spot.notes.length > 0 && (
                                            <div className="flex flex-wrap gap-1 mb-2">
                                                {spot.notes.map((note, index) => (
                                                    <span key={index} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                                        {note}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        <div className="flex items-center justify-between text-xs text-gray-500">
                                            <span>{spot.city.city}</span>
                                            <span>{formatDate(spot.createdAt)}</span>
                                        </div>
                                        {spot.conditions.length > 0 && (
                                            <div className="flex flex-wrap gap-1 mt-2">
                                                {spot.conditions.map((condition, index) => (
                                                    <span key={index} className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                                                        {condition}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        {spot.googleRating && (
                                            <div className="flex items-center gap-1 mt-2">
                                                <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                                <span className="text-xs text-gray-600">
                                                    {spot.googleRating} {spot.googleRatingCount && `(${spot.googleRatingCount})`}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                                {drifter.spots.length > 5 && (
                                    <div className="text-center pt-2">
                                        <span className="text-sm text-gray-500">
                                            and {drifter.spots.length - 5} more spots...
                                        </span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}