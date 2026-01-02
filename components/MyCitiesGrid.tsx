'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import MyCityCard from './MyCityCard';
import LogSpot from './LogSpot';

interface VisitedCity {
    id: string;
    city: string;
    firstYear?: number;
    createdAt: string;
    _count?: {
        spots: number;
    };
}

interface MyCitiesGridProps {
    refreshTrigger?: number;
    className?: string;
}

export default function MyCitiesGrid({ refreshTrigger, className = '' }: MyCitiesGridProps) {
    const { data: session } = useSession();
    const [cities, setCities] = useState<VisitedCity[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showLogSpot, setShowLogSpot] = useState(false);
    const [selectedCity, setSelectedCity] = useState<{ id: string; name: string } | null>(null);

    const fetchCities = async () => {
        if (!session) return;

        try {
            const response = await fetch('/api/user/visited-cities');
            if (response.ok) {
                const data = await response.json();
                setCities(data);
            }
        } catch (error) {
            console.error('Error fetching visited cities:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCities();
    }, [session, refreshTrigger]);

    const handleDelete = (cityId: string) => {
        setCities(cities.filter(city => city.id !== cityId));
    };

    const handleLogSpot = (cityId: string, cityName: string) => {
        setSelectedCity({ id: cityId, name: cityName });
        setShowLogSpot(true);
    };

    const handleSpotLogged = () => {
        setShowLogSpot(false);
        setSelectedCity(null);
        // Refresh cities to update spot counts
        fetchCities();
    };

    if (!session) {
        return (
            <div className={`bg-gray-50 border border-gray-200 rounded-xl p-8 text-center ${className}`}>
                <p className="text-gray-600">Please log in to view your cities</p>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className={`${className}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 animate-pulse">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-gray-200 rounded-xl"></div>
                                <div>
                                    <div className="h-5 bg-gray-200 rounded w-32 mb-2"></div>
                                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                                </div>
                            </div>
                            <div className="flex gap-4 mb-6">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
                                    <div>
                                        <div className="h-3 bg-gray-200 rounded w-16 mb-1"></div>
                                        <div className="h-3 bg-gray-200 rounded w-12"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <div className="flex-1 h-12 bg-gray-200 rounded-lg"></div>
                                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <>
            <div className={className}>
                {cities.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No cities yet</h3>
                        <p className="text-gray-600 max-w-sm mx-auto">
                            Start building your travel map by adding cities you've visited
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Cities</h2>
                            <p className="text-gray-600">
                                {cities.length === 1 ? '1 city visited' : `${cities.length} cities visited`}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {cities.map((city) => (
                                <MyCityCard
                                    key={city.id}
                                    city={city}
                                    onDelete={handleDelete}
                                    onLogSpot={handleLogSpot}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Log Spot Modal */}
            {showLogSpot && selectedCity && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-gray-900">
                                Log a Spot in {selectedCity.name}
                            </h2>
                            <button
                                onClick={() => {
                                    setShowLogSpot(false);
                                    setSelectedCity(null);
                                }}
                                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="p-6">
                            <LogSpot
                                cityId={selectedCity.id}
                                cityName={selectedCity.name}
                                cityLocation={undefined} // TODO: Add city coordinates for biased search
                                onSpotLogged={handleSpotLogged}
                                className="border-0 shadow-none p-0"
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}