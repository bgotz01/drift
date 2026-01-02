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

    return (
        <div
            className={`group relative bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden ${className}`}
            onMouseEnter={() => setShowActions(true)}
            onMouseLeave={() => setShowActions(false)}
        >
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            {/* Clickable Content */}
            <Link
                href={`/my-cities/${encodeURIComponent(city.city.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}`}
                className="block relative p-6 cursor-pointer"
            >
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

                {/* Spots Logged Section */}
                <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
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
                                    Click to view and manage
                                </p>
                            </div>
                        </div>
                        <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </div>
                </div>
            </Link>

            {/* Actions Menu - Outside the clickable area */}
            <div className="absolute top-4 right-4">
                <div className={`flex items-center gap-2 transition-all duration-200 ${showActions ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}`}>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleLogSpot();
                        }}
                        className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all duration-200"
                        title="Log a spot"
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                    </button>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleDelete();
                        }}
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
    );
}