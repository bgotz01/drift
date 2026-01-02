'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import SpotCard from './SpotCard';

interface Spot {
    id: string;
    name: string;
    location?: string;
    category: string;
    notes: string[];
    conditions: string[];
    promoText?: string;
    googleMapsUrl?: string;
    instagramUrl?: string;
    websiteUrl?: string;
    createdAt: string;
    city?: {
        city: string;
    };
}

interface SpotsListProps {
    cityId?: string;
    cityName?: string;
    className?: string;
}

const CATEGORIES = [
    { id: 'ALL', emoji: '🌟', label: 'All' },
    { id: 'FOOD', emoji: '🥐', label: 'Food' },
    { id: 'WORK', emoji: '💻', label: 'Work' },
    { id: 'DRINK', emoji: '🍸', label: 'Drink' },
    { id: 'PARTY', emoji: '🎉', label: 'Party' },
    { id: 'CHILL', emoji: '🌿', label: 'Chill' },
    { id: 'BODY', emoji: '🧘', label: 'Body' },
];

export default function SpotsList({ cityId, cityName, className = '' }: SpotsListProps) {
    const { data: session } = useSession();
    const [spots, setSpots] = useState<Spot[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('ALL');

    useEffect(() => {
        if (session) {
            fetchSpots();
        }
    }, [session, cityId, selectedCategory]);

    const fetchSpots = async () => {
        try {
            setLoading(true);
            const params = new URLSearchParams();

            if (cityId) {
                params.append('cityId', cityId);
            }

            if (selectedCategory !== 'ALL') {
                params.append('category', selectedCategory);
            }

            const response = await fetch(`/api/spots?${params.toString()}`);

            if (response.ok) {
                const data = await response.json();
                // Handle both old format (direct array) and new format (object with spots array)
                const spotsData = Array.isArray(data) ? data : data.spots || [];
                setSpots(spotsData);
            } else {
                setError('Failed to load spots');
            }
        } catch (error) {
            console.error('Error fetching spots:', error);
            setError('An error occurred while loading spots');
        } finally {
            setLoading(false);
        }
    };

    if (!session) {
        return (
            <div className={`bg-gray-50 border border-gray-200 rounded-lg p-6 text-center ${className}`}>
                <p className="text-gray-600">Please log in to view your spots</p>
            </div>
        );
    }

    if (loading) {
        return (
            <div className={`bg-white border border-gray-200 rounded-xl shadow-sm p-8 ${className}`}>
                <div className="flex items-center justify-center">
                    <div className="animate-spin h-6 w-6 border-2 border-purple-600 border-t-transparent rounded-full"></div>
                    <span className="ml-3 text-gray-600">Loading spots...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={`bg-red-50 border border-red-200 rounded-lg p-6 text-center ${className}`}>
                <p className="text-red-600">{error}</p>
                <button
                    onClick={fetchSpots}
                    className="mt-3 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className={`bg-white border border-gray-200 rounded-xl shadow-sm p-8 ${className}`}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-gray-900">
                            {cityName ? `Spots in ${cityName}` : 'Your Spots'}
                        </h3>
                        <p className="text-sm text-gray-600">
                            {spots.length} {spots.length === 1 ? 'spot' : 'spots'} logged
                        </p>
                    </div>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${selectedCategory === category.id
                                ? 'bg-purple-100 text-purple-700 border border-purple-300'
                                : 'bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200'
                                }`}
                        >
                            <span>{category.emoji}</span>
                            {category.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Spots Grid */}
            {spots.length === 0 ? (
                <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <h4 className="text-lg font-medium text-gray-900 mb-2">No spots yet</h4>
                    <p className="text-gray-600 mb-4">
                        {selectedCategory === 'ALL'
                            ? 'Start logging spots you discover!'
                            : `No ${CATEGORIES.find(c => c.id === selectedCategory)?.label.toLowerCase()} spots logged yet.`
                        }
                    </p>
                    {selectedCategory !== 'ALL' && (
                        <button
                            onClick={() => setSelectedCategory('ALL')}
                            className="text-purple-600 hover:text-purple-700 font-medium"
                        >
                            View all spots
                        </button>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {spots.map((spot) => (
                        <SpotCard key={spot.id} spot={spot} />
                    ))}
                </div>
            )}
        </div>
    );
}