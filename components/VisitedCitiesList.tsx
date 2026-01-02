'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';

interface VisitedCity {
    id: string;
    city: string;
    firstYear?: number;
    createdAt: string;
}

interface VisitedCitiesListProps {
    refreshTrigger?: number;
    className?: string;
}

export default function VisitedCitiesList({ refreshTrigger, className = '' }: VisitedCitiesListProps) {
    const { data: session } = useSession();
    const [cities, setCities] = useState<VisitedCity[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<string | null>(null);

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

    const handleDelete = async (cityId: string) => {
        if (!confirm('Are you sure you want to remove this city?')) return;

        setDeletingId(cityId);
        try {
            const response = await fetch(`/api/user/visited-cities?id=${cityId}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                setCities(cities.filter(city => city.id !== cityId));
            } else {
                console.error('Failed to delete city');
            }
        } catch (error) {
            console.error('Error deleting city:', error);
        } finally {
            setDeletingId(null);
        }
    };

    if (!session) {
        return null;
    }

    if (isLoading) {
        return (
            <div className={`bg-white border border-gray-200 rounded-xl shadow-sm p-8 ${className}`}>
                <div className="animate-pulse">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                        <div>
                            <div className="h-5 bg-gray-200 rounded w-32 mb-2"></div>
                            <div className="h-4 bg-gray-200 rounded w-24"></div>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="h-16 bg-gray-100 rounded-lg"></div>
                        <div className="h-16 bg-gray-100 rounded-lg"></div>
                        <div className="h-16 bg-gray-100 rounded-lg"></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={`bg-white border border-gray-200 rounded-xl shadow-sm p-8 ${className}`}>
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-gray-900">Your cities</h3>
                        <p className="text-sm text-gray-600">
                            {cities.length === 0 ? 'No cities added yet' :
                                cities.length === 1 ? '1 city visited' :
                                    `${cities.length} cities visited`}
                        </p>
                    </div>
                </div>
            </div>

            {cities.length === 0 ? (
                <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <h4 className="text-lg font-medium text-gray-900 mb-2">No cities yet</h4>
                    <p className="text-gray-500 text-sm max-w-sm mx-auto">
                        Start building your travel map by adding cities you've visited above
                    </p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {cities.map((city) => (
                        <div key={city.id} className="group bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition-all duration-200 border border-transparent hover:border-gray-200">
                            <div className="flex items-center justify-between">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                            <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-semibold text-gray-900 truncate">{city.city}</h4>
                                            {city.firstYear && (
                                                <p className="text-sm text-gray-600 mt-1">
                                                    First visited in {city.firstYear}
                                                </p>
                                            )}
                                        </div>
                                        {city.firstYear && (
                                            <span className="text-xs font-medium text-blue-700 bg-blue-100 px-3 py-1 rounded-full flex-shrink-0">
                                                {city.firstYear}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleDelete(city.id)}
                                    disabled={deletingId === city.id}
                                    className="ml-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 disabled:opacity-50 opacity-0 group-hover:opacity-100"
                                    title="Remove city"
                                >
                                    {deletingId === city.id ? (
                                        <div className="animate-spin h-4 w-4 border-2 border-gray-300 border-t-red-500 rounded-full"></div>
                                    ) : (
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}