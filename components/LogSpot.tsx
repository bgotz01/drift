'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import PlaceAutocomplete from './PlaceAutocomplete';

interface LogSpotProps {
    cityId?: string;
    cityName?: string;
    cityLocation?: { lat: number; lng: number }; // For biased place search
    onSpotLogged?: (spot: any) => void;
    className?: string;
}

interface SelectedPlace {
    placeId: string;
    name: string;
    address: string;
    location: {
        lat: number;
        lng: number;
    };
    types: string[];
    rating?: number;
    userRatingsTotal?: number;
    photoReference?: string;
    display: string;
}

type SaveStatus = 'idle' | 'saving' | 'success' | 'error';

type SpotCategory = 'FOOD' | 'WORK' | 'FITNESS';

const CATEGORIES = [
    { id: 'FOOD', emoji: '🥐', label: 'Food', description: 'Cafés, restaurants, bakeries, quick bites' },
    { id: 'WORK', emoji: '💻', label: 'Work/Cafe', description: 'Cafés, coworking, hotel lobbies, libraries' },
    { id: 'FITNESS', emoji: '💪', label: 'Fitness', description: 'Gyms, yoga, pilates, massage, sauna' },
] as const;

const PRESET_NOTES = ['Solid', 'Chill', 'Good vibe'];
const PRESET_CONDITIONS = ['Tuesdays only', 'Before 7pm', 'With promo'];

export default function LogSpot({ cityId, cityName, cityLocation, onSpotLogged, className = '' }: LogSpotProps) {
    const { data: session } = useSession();

    // Place selection state
    const [placeQuery, setPlaceQuery] = useState('');
    const [selectedPlace, setSelectedPlace] = useState<SelectedPlace | null>(null);

    // Form state
    const [category, setCategory] = useState<SpotCategory>('FOOD');
    const [notes, setNotes] = useState<string[]>([]);
    const [customNote, setCustomNote] = useState('');
    const [conditions, setConditions] = useState<string[]>([]);
    const [customCondition, setCustomCondition] = useState('');
    const [promoText, setPromoText] = useState('');

    // Links state
    const [instagramUrl, setInstagramUrl] = useState('');
    const [websiteUrl, setWebsiteUrl] = useState('');
    const [showLinksSection, setShowLinksSection] = useState(false);

    // UI state
    const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const hasPromo = conditions.includes('With promo');

    const handlePlaceSelect = (place: SelectedPlace) => {
        setSelectedPlace(place);
        setPlaceQuery(place.name); // Show just the name in the input
    };

    const clearSelectedPlace = () => {
        setSelectedPlace(null);
        setPlaceQuery('');
    };

    const toggleNote = (note: string) => {
        setNotes(prev =>
            prev.includes(note)
                ? prev.filter(n => n !== note)
                : [...prev, note]
        );
    };

    const addCustomNote = () => {
        if (customNote.trim() && !notes.includes(customNote.trim())) {
            setNotes(prev => [...prev, customNote.trim()]);
            setCustomNote('');
        }
    };

    const removeNote = (note: string) => {
        setNotes(prev => prev.filter(n => n !== note));
    };

    const toggleCondition = (condition: string) => {
        setConditions(prev => {
            const newConditions = prev.includes(condition)
                ? prev.filter(c => c !== condition)
                : [...prev, condition];

            // Clear promo text if "With promo" is removed
            if (condition === 'With promo' && !newConditions.includes('With promo')) {
                setPromoText('');
            }

            return newConditions;
        });
    };

    const addCustomCondition = () => {
        if (customCondition.trim() && !conditions.includes(customCondition.trim())) {
            setConditions(prev => [...prev, customCondition.trim()]);
            setCustomCondition('');
        }
    };

    const removeCondition = (condition: string) => {
        setConditions(prev => prev.filter(c => c !== condition));
        if (condition === 'With promo') {
            setPromoText('');
        }
    };

    // Generate Google Maps URL from place data
    const generateGoogleMapsUrl = (place: SelectedPlace) => {
        return `https://www.google.com/maps/place/?q=place_id:${place.placeId}`;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!session) {
            setErrorMessage('Please log in to log spots');
            return;
        }

        if (!selectedPlace) {
            setErrorMessage('Please select a place from the search results');
            return;
        }

        // Validate URLs if provided
        if (instagramUrl.trim() && !isValidUrl(instagramUrl.trim())) {
            setErrorMessage('Please enter a valid Instagram URL');
            return;
        }

        if (websiteUrl.trim() && !isValidUrl(websiteUrl.trim())) {
            setErrorMessage('Please enter a valid website URL');
            return;
        }

        setSaveStatus('saving');
        setErrorMessage('');

        try {
            const response = await fetch('/api/spots', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    // Place data from Google Places
                    name: selectedPlace.name,
                    googlePlaceId: selectedPlace.placeId,
                    address: selectedPlace.address,
                    latitude: selectedPlace.location.lat,
                    longitude: selectedPlace.location.lng,
                    googleRating: selectedPlace.rating,
                    googleRatingCount: selectedPlace.userRatingsTotal,
                    placeTypes: selectedPlace.types,
                    googleMapsUrl: generateGoogleMapsUrl(selectedPlace),

                    // User input
                    category,
                    notes,
                    conditions,
                    promoText: hasPromo ? promoText.trim() || null : null,
                    instagramUrl: instagramUrl.trim() || null,
                    websiteUrl: websiteUrl.trim() || null,
                    cityId,
                }),
            });

            if (response.ok) {
                const newSpot = await response.json();
                setSaveStatus('success');

                // Reset form
                setPlaceQuery('');
                setSelectedPlace(null);
                setCategory('FOOD');
                setNotes([]);
                setCustomNote('');
                setConditions([]);
                setCustomCondition('');
                setPromoText('');
                setInstagramUrl('');
                setWebsiteUrl('');
                setShowLinksSection(false);

                // Call callback if provided
                if (onSpotLogged) {
                    onSpotLogged(newSpot);
                }

                // Clear success message after 3 seconds
                setTimeout(() => {
                    setSaveStatus('idle');
                }, 3000);
            } else {
                const result = await response.json();
                setSaveStatus('error');
                setErrorMessage(result.error || 'Failed to log spot');

                setTimeout(() => {
                    setSaveStatus('idle');
                    setErrorMessage('');
                }, 5000);
            }
        } catch (error) {
            console.error('Error logging spot:', error);
            setSaveStatus('error');
            setErrorMessage('An error occurred while logging the spot');

            setTimeout(() => {
                setSaveStatus('idle');
                setErrorMessage('');
            }, 5000);
        }
    };

    // URL validation helper
    const isValidUrl = (string: string) => {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    };

    if (!session) {
        return (
            <div className={`bg-gray-50 border border-gray-200 rounded-lg p-6 text-center ${className}`}>
                <p className="text-gray-600">Please log in to log spots</p>
            </div>
        );
    }

    return (
        <div className={`bg-white border border-gray-200 rounded-xl shadow-sm p-8 ${className}`}>
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-gray-900">Log a Spot</h3>
                        <p className="text-sm text-gray-600">
                            {cityName ? `Add a spot in ${cityName}` : 'Track a great place you found'}
                        </p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Place Selection */}
                <div>
                    <label htmlFor="place" className="block text-sm font-semibold text-gray-700 mb-3">
                        Search for a place <span className="text-red-500">*</span>
                    </label>
                    <PlaceAutocomplete
                        value={placeQuery}
                        onChange={setPlaceQuery}
                        onPlaceSelect={handlePlaceSelect}
                        placeholder="Search for cafes, restaurants, bars..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                        cityLocation={cityLocation}
                        cityName={cityName}
                    />

                    {/* Selected Place Preview */}
                    {selectedPlace && (
                        <div className="mt-3 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h4 className="font-semibold text-purple-900">{selectedPlace.name}</h4>
                                        {selectedPlace.rating && (
                                            <div className="flex items-center gap-1">
                                                <span className="text-yellow-400">⭐</span>
                                                <span className="text-sm text-purple-700">
                                                    {selectedPlace.rating.toFixed(1)}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-sm text-purple-700">{selectedPlace.address}</p>
                                    <div className="flex flex-wrap gap-1 mt-2">
                                        {selectedPlace.types.slice(0, 3).map((type) => (
                                            <span
                                                key={type}
                                                className="px-2 py-1 bg-purple-100 text-purple-600 text-xs rounded-full"
                                            >
                                                {type.replace(/_/g, ' ')}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={clearSelectedPlace}
                                    className="ml-3 p-1 text-purple-400 hover:text-purple-600 rounded"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Links Section */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <label className="block text-sm font-semibold text-gray-700">
                            Links
                            <span className="text-gray-400 font-normal ml-1">(optional)</span>
                        </label>
                        <button
                            type="button"
                            onClick={() => setShowLinksSection(!showLinksSection)}
                            className="text-sm text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1"
                        >
                            {showLinksSection ? 'Hide links' : 'Add links'}
                            <svg
                                className={`w-4 h-4 transition-transform duration-200 ${showLinksSection ? 'rotate-180' : ''}`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                    </div>

                    {showLinksSection && (
                        <div className="space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                            {/* Instagram URL */}
                            <div>
                                <label htmlFor="instagramUrl" className="block text-sm font-medium text-gray-700 mb-2">
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                        </svg>
                                        Instagram
                                    </div>
                                </label>
                                <input
                                    type="url"
                                    id="instagramUrl"
                                    value={instagramUrl}
                                    onChange={(e) => setInstagramUrl(e.target.value)}
                                    placeholder="https://instagram.com/..."
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                                />
                            </div>

                            {/* Website URL */}
                            <div>
                                <label htmlFor="websiteUrl" className="block text-sm font-medium text-gray-700 mb-2">
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9" />
                                        </svg>
                                        Website
                                    </div>
                                </label>
                                <input
                                    type="url"
                                    id="websiteUrl"
                                    value={websiteUrl}
                                    onChange={(e) => setWebsiteUrl(e.target.value)}
                                    placeholder="https://example.com"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                                />
                            </div>

                            <div className="text-xs text-gray-500 mt-2">
                                <p>💡 <strong>Tip:</strong> Google Maps link will be automatically generated from the selected place</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Category Selection */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Category <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setCategory(cat.id as SpotCategory)}
                                className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${category === cat.id
                                    ? 'border-purple-500 bg-purple-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-lg">{cat.emoji}</span>
                                    <span className="font-semibold text-gray-900">{cat.label}</span>
                                </div>
                                <p className="text-xs text-gray-600">{cat.description}</p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Notes */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Add Notes
                        <span className="text-gray-400 font-normal ml-1">(tap or type)</span>
                    </label>

                    {/* Preset Notes */}
                    <div className="flex flex-wrap gap-2 mb-3">
                        {PRESET_NOTES.map((note) => (
                            <button
                                key={note}
                                type="button"
                                onClick={() => toggleNote(note)}
                                className={`px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${notes.includes(note)
                                    ? 'bg-blue-100 text-blue-700 border border-blue-300'
                                    : 'bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200'
                                    }`}
                            >
                                {note}
                            </button>
                        ))}
                    </div>

                    {/* Custom Note Input */}
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={customNote}
                            onChange={(e) => setCustomNote(e.target.value)}
                            placeholder="Add custom note..."
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomNote())}
                        />
                        <button
                            type="button"
                            onClick={addCustomNote}
                            disabled={!customNote.trim()}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                        >
                            Add
                        </button>
                    </div>

                    {/* Selected Notes */}
                    {notes.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                            {notes.map((note) => (
                                <span
                                    key={note}
                                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                                >
                                    {note}
                                    <button
                                        type="button"
                                        onClick={() => removeNote(note)}
                                        className="ml-1 hover:text-blue-900"
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {/* When it works (Conditions) */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                        When it works
                        <span className="text-gray-400 font-normal ml-1">(conditions)</span>
                    </label>

                    {/* Preset Conditions */}
                    <div className="flex flex-wrap gap-2 mb-3">
                        {PRESET_CONDITIONS.map((condition) => (
                            <button
                                key={condition}
                                type="button"
                                onClick={() => toggleCondition(condition)}
                                className={`px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${conditions.includes(condition)
                                    ? 'bg-green-100 text-green-700 border border-green-300'
                                    : 'bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200'
                                    }`}
                            >
                                {condition}
                            </button>
                        ))}
                    </div>

                    {/* Custom Condition Input */}
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={customCondition}
                            onChange={(e) => setCustomCondition(e.target.value)}
                            placeholder="Add custom condition..."
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomCondition())}
                        />
                        <button
                            type="button"
                            onClick={addCustomCondition}
                            disabled={!customCondition.trim()}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                        >
                            Add
                        </button>
                    </div>

                    {/* Selected Conditions */}
                    {conditions.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                            {conditions.map((condition) => (
                                <span
                                    key={condition}
                                    className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                                >
                                    {condition}
                                    <button
                                        type="button"
                                        onClick={() => removeCondition(condition)}
                                        className="ml-1 hover:text-green-900"
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {/* Promo Text (conditional) */}
                {hasPromo && (
                    <div>
                        <label htmlFor="promoText" className="block text-sm font-semibold text-gray-700 mb-3">
                            Promo details
                        </label>
                        <input
                            type="text"
                            id="promoText"
                            value={promoText}
                            onChange={(e) => setPromoText(e.target.value)}
                            placeholder="50% off burgers on Tuesdays"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                        />
                    </div>
                )}

                {/* Submit Button and Status */}
                <div className="flex items-center gap-4 pt-4">
                    <button
                        type="submit"
                        disabled={saveStatus === 'saving' || !selectedPlace}
                        className="bg-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-purple-600 flex items-center gap-2"
                    >
                        {saveStatus === 'saving' ? (
                            <>
                                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                                Logging...
                            </>
                        ) : (
                            <>
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                Log Spot
                            </>
                        )}
                    </button>

                    {/* Status Messages */}
                    {saveStatus === 'success' && (
                        <div className="flex items-center text-green-600 bg-green-50 px-4 py-2 rounded-lg">
                            <svg className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="font-medium">Spot logged successfully!</span>
                        </div>
                    )}

                    {saveStatus === 'error' && (
                        <div className="flex items-center text-red-600 bg-red-50 px-4 py-2 rounded-lg">
                            <svg className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                            <span className="font-medium">{errorMessage}</span>
                        </div>
                    )}
                </div>
            </form>
        </div>
    );
}