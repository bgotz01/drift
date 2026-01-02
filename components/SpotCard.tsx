'use client';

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

interface SpotCardProps {
    spot: Spot;
    className?: string;
}

const CATEGORY_CONFIG = {
    FOOD: { emoji: '🥐', label: 'Food', color: 'bg-orange-50 text-orange-700 border-orange-200' },
    WORK: { emoji: '💻', label: 'Work', color: 'bg-blue-50 text-blue-700 border-blue-200' },
    DRINK: { emoji: '🍸', label: 'Drink', color: 'bg-pink-50 text-pink-700 border-pink-200' },
    PARTY: { emoji: '🎉', label: 'Party', color: 'bg-purple-50 text-purple-700 border-purple-200' },
    CHILL: { emoji: '🌿', label: 'Chill', color: 'bg-green-50 text-green-700 border-green-200' },
    BODY: { emoji: '🧘', label: 'Body', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
} as const;

export default function SpotCard({ spot, className = '' }: SpotCardProps) {
    const categoryConfig = CATEGORY_CONFIG[spot.category as keyof typeof CATEGORY_CONFIG] || CATEGORY_CONFIG.FOOD;
    const hasPromo = spot.conditions.includes('With promo') && spot.promoText;

    return (
        <div className={`bg-white border border-gray-200 rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200 ${className}`}>
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{spot.name}</h3>
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${categoryConfig.color}`}>
                            <span>{categoryConfig.emoji}</span>
                            {categoryConfig.label}
                        </span>
                    </div>

                    {/* Links - Right below spot name */}
                    {(spot.googleMapsUrl || spot.instagramUrl || spot.websiteUrl) && (
                        <div className="flex flex-wrap gap-2 mb-3">
                            {spot.googleMapsUrl && (
                                <a
                                    href={spot.googleMapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-2 py-1 bg-red-50 text-red-700 rounded-full text-xs font-medium hover:bg-red-100 transition-colors"
                                >
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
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
                                    className="inline-flex items-center gap-1 px-2 py-1 bg-pink-50 text-pink-700 rounded-full text-xs font-medium hover:bg-pink-100 transition-colors"
                                >
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                    Instagram
                                </a>
                            )}
                            {spot.websiteUrl && (
                                <a
                                    href={spot.websiteUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium hover:bg-blue-100 transition-colors"
                                >
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9" />
                                    </svg>
                                    Website
                                </a>
                            )}
                        </div>
                    )}

                    {spot.location && (
                        <p className="text-sm text-gray-600 mb-1">{spot.location}</p>
                    )}

                    {spot.city && (
                        <p className="text-xs text-gray-500">{spot.city.city}</p>
                    )}
                </div>
            </div>

            {/* Notes */}
            {spot.notes.length > 0 && (
                <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Notes</h4>
                    <div className="flex flex-wrap gap-2">
                        {spot.notes.map((note, index) => (
                            <span
                                key={index}
                                className="inline-block px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
                            >
                                {note}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Conditions */}
            {spot.conditions.length > 0 && (
                <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">When it works</h4>
                    <div className="flex flex-wrap gap-2">
                        {spot.conditions.map((condition, index) => (
                            <span
                                key={index}
                                className="inline-block px-2 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium"
                            >
                                {condition}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Promo Text */}
            {hasPromo && (
                <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-yellow-600">🎟️</span>
                        <h4 className="text-sm font-medium text-yellow-800">Promo</h4>
                    </div>
                    <p className="text-sm text-yellow-700">{spot.promoText}</p>
                </div>
            )}

            {/* Footer */}
            <div className="pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-500">
                    Logged {new Date(spot.createdAt).toLocaleDateString()}
                </p>
            </div>
        </div>
    );
}