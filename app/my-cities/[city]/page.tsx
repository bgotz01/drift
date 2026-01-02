'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import LogSpot from '../../../components/LogSpot';
import SpotsList from '../../../components/SpotsList';

interface VisitedCity {
    id: string;
    city: string;
    firstYear?: number;
    createdAt: string;
    _count: {
        spots: number;
    };
}

export default function MyCityPage() {
    const router = useRouter();
    const params = useParams();
    const cityParam = params.city as string;

    const [city, setCity] = useState<VisitedCity | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string>('');
    const [showLogSpot, setShowLogSpot] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    // Decode the city name from URL
    const decodedCityName = decodeURIComponent(cityParam).replace(/-/g, ' ');

    useEffect(() => {
        fetchCityData();
    }, [cityParam, router]);

    const fetchCityData = async () => {
        try {
            const response = await fetch('/api/user/visited-cities');
            if (response.ok) {
                const cities = await response.json();
                // Find the city that matches our URL parameter
                const matchedCity = cities.find((c: VisitedCity) =>
                    c.city.toLowerCase().replace(/[^a-z0-9]+/g, '-') === cityParam ||
                    c.city.toLowerCase() === decodedCityName.toLowerCase()
                );

                if (matchedCity) {
                    setCity(matchedCity);
                } else {
                    setError('City not found in your visited cities');
                }
            } else {
                setError('Failed to load city data');
            }
        } catch (error) {
            console.error('Error fetching city data:', error);
            setError('An error occurred while loading city data');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSpotLogged = () => {
        setRefreshTrigger(prev => prev + 1);
        setShowLogSpot(false);
        // Refresh city data to update spot count
        fetchCityData();
    };

    if (isLoading) {
        return (
            <main className="min-h-screen bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="animate-pulse">
                        {/* Header skeleton */}
                        <div className="mb-8">
                            <div className="h-4 bg-gray-200 rounded w-32 mb-4"></div>
                            <div className="h-10 bg-gray-200 rounded w-64 mb-2"></div>
                            <div className="h-6 bg-gray-200 rounded w-48"></div>
                        </div>

                        {/* Content skeleton */}
                        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                            <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
                            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="min-h-screen bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">City Not Found</h1>
                        <p className="text-gray-600 mb-6">{error}</p>
                        <Link
                            href="/my-cities"
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                        >
                            Back to My Cities
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    if (!city) {
        return null;
    }

    // Extract city and country from the full city string
    const [cityName, country] = city.city.includes(',')
        ? city.city.split(',').map(s => s.trim())
        : [city.city, ''];

    return (
        <main className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Back Button */}
                <div className="mb-6">
                    <Link
                        href="/my-cities"
                        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to My Cities
                    </Link>
                </div>

                {/* City Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6 shadow-lg">
                        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">{cityName}</h1>
                    {country && (
                        <p className="text-xl text-gray-600 mb-4">{country}</p>
                    )}

                    {/* City Stats */}
                    <div className="flex items-center justify-center gap-6 text-sm text-gray-600">
                        {city.firstYear && (
                            <div className="flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span>First visited {city.firstYear}</span>
                            </div>
                        )}
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>{city._count.spots} spot{city._count.spots !== 1 ? 's' : ''} logged</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Added {new Date(city.createdAt).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>

                {/* Log Spot Button */}
                <div className="text-center mb-8">
                    <button
                        onClick={() => setShowLogSpot(!showLogSpot)}
                        className={`${showLogSpot
                            ? 'bg-gray-600 hover:bg-gray-700'
                            : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                            } text-white px-8 py-4 rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 flex items-center gap-3 shadow-lg hover:shadow-xl mx-auto`}
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {showLogSpot ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            )}
                        </svg>
                        {showLogSpot ? 'Cancel' : 'Log a New Spot'}
                    </button>
                </div>

                {/* Log Spot Form */}
                {showLogSpot && (
                    <div className="max-w-2xl mx-auto mb-12">
                        <LogSpot
                            cityId={city.id}
                            cityName={city.city}
                            onSpotLogged={handleSpotLogged}
                            className="shadow-lg"
                        />
                    </div>
                )}

                {/* Spots List */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                            <svg className="w-4 h-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-semibold text-gray-900">Your Spots in {cityName}</h2>
                    </div>

                    <SpotsList
                        cityId={city.id}
                        refreshTrigger={refreshTrigger}
                        showCityName={false}
                        showHeader={false}
                        className="!p-0 !border-0 !shadow-none !bg-transparent"
                    />
                </div>
            </div>
        </main>
    );
}