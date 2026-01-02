'use client';

interface Spot {
    id: string;
    name: string;
    location?: string;
    category: 'FOOD' | 'WORK' | 'FITNESS';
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
    showCityName?: boolean;
}

const CATEGORY_CONFIG = {
    FOOD: { emoji: '🥐', label: 'Food' },
    WORK: { emoji: '💻', label: 'Work/Café' },
    FITNESS: { emoji: '🧘', label: 'Fitness' },
} as const;

export default function SpotCard({ spot, className = '', showCityName = true }: SpotCardProps) {
    const categoryConfig = CATEGORY_CONFIG[spot.category] || CATEGORY_CONFIG.FOOD;
    const hasPromo = !!spot.promoText;
    const hasLinks = !!(spot.googleMapsUrl || spot.instagramUrl || spot.websiteUrl);

    // Determine the right label for conditions
    const getConditionsLabel = () => {
        if (hasPromo || spot.conditions.some(c => c.toLowerCase().includes('promo') || c.toLowerCase().includes('deal'))) {
            return 'Only worth it when';
        }
        return 'Best when';
    };

    return (
        <div className={`bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden flex flex-col ${className}`}>
            {/* Header - Fixed minimum height for alignment */}
            <div className="p-6 pb-4 bg-gray-50 border-b border-gray-100 h-32 flex flex-col flex-shrink-0">
                <div className="flex items-start justify-between mb-3">
                    {/* Category - Small and subtle */}
                    <span className="inline-flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-md">
                        <span>{categoryConfig.emoji}</span>
                        {categoryConfig.label}
                    </span>

                    {/* Links - Just icons, top right */}
                    {hasLinks && (
                        <div className="flex gap-1">
                            {spot.googleMapsUrl && (
                                <a
                                    href={spot.googleMapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                                    title="Google Maps"
                                >
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                    </svg>
                                </a>
                            )}
                            {spot.instagramUrl && (
                                <a
                                    href={spot.instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1 text-gray-400 hover:text-pink-600 transition-colors"
                                    title="Instagram"
                                >
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.40s-.644-1.44-1.439-1.40z" />
                                    </svg>
                                </a>
                            )}
                            {spot.websiteUrl && (
                                <a
                                    href={spot.websiteUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                                    title="Website"
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9" />
                                    </svg>
                                </a>
                            )}
                        </div>
                    )}
                </div>

                {/* Spot name - Limited to 2 lines, flexible space */}
                <div className="flex-1 flex flex-col justify-center">
                    <h3 className="text-lg font-semibold text-gray-900 leading-tight line-clamp-2">
                        {spot.name}
                    </h3>
                </div>

                {/* Location - single line, always at bottom */}
                <div className="text-sm text-gray-600 mt-2">
                    {spot.location && spot.city && showCityName ? (
                        <span>{spot.location} • {spot.city.city}</span>
                    ) : spot.location ? (
                        <span>{spot.location}</span>
                    ) : spot.city && showCityName ? (
                        <span>{spot.city.city}</span>
                    ) : null}
                </div>
            </div>

            {/* Body - Content - NOTES ALWAYS START HERE */}
            <div className="p-6 flex-1">
                {/* Notes */}
                {spot.notes.length > 0 && (
                    <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Notes</h4>
                        <div className="flex flex-wrap gap-2">
                            {spot.notes.map((note, index) => (
                                <span
                                    key={index}
                                    className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                                >
                                    {note}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Best when / Only worth it when */}
                {(spot.conditions.length > 0 || hasPromo) && (
                    <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">{getConditionsLabel()}</h4>
                        <div className="flex flex-wrap gap-2">
                            {spot.conditions.map((condition, index) => (
                                <span
                                    key={index}
                                    className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                                >
                                    {condition}
                                </span>
                            ))}
                            {hasPromo && spot.promoText && spot.promoText.length < 30 && (
                                <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs">
                                    {spot.promoText}
                                </span>
                            )}
                        </div>
                    </div>
                )}

                {/* Long promo text - separate callout */}
                {hasPromo && spot.promoText && spot.promoText.length >= 30 && (
                    <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-amber-600">🎟️</span>
                            <h4 className="text-sm font-medium text-amber-800">Promo</h4>
                        </div>
                        <p className="text-sm text-amber-700">{spot.promoText}</p>
                    </div>
                )}
            </div>

            {/* Footer - ALWAYS AT BOTTOM */}
            <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 flex-shrink-0">
                <p className="text-xs text-gray-500 text-center">
                    Saved {new Date(spot.createdAt).toLocaleDateString()}
                </p>
            </div>
        </div>
    );
}