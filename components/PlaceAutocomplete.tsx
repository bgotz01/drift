'use client';

import { useState, useRef, useEffect } from 'react';

interface PlaceData {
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

interface PlaceAutocompleteProps {
    value: string;
    onChange: (value: string) => void;
    onPlaceSelect: (place: PlaceData) => void;
    placeholder?: string;
    className?: string;
    cityLocation?: { lat: number; lng: number }; // For biased results
    cityName?: string; // For text-based biasing when no coordinates available
}

export default function PlaceAutocomplete({
    value,
    onChange,
    onPlaceSelect,
    placeholder,
    className,
    cityLocation,
    cityName
}: PlaceAutocompleteProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [filteredPlaces, setFilteredPlaces] = useState<PlaceData[]>([]);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedValue, setSelectedValue] = useState<string>('');
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Don't auto-initialize selectedValue - only set it when a place is actually selected
    // useEffect(() => {
    //     if (value && !selectedValue) {
    //         setSelectedValue(value);
    //     }
    // }, [value, selectedValue]);

    useEffect(() => {
        const searchPlaces = async () => {
            console.log('PlaceAutocomplete: searchPlaces called with value:', value, 'selectedValue:', selectedValue);

            // Don't search if this value was just selected from dropdown
            if (value === selectedValue) {
                console.log('PlaceAutocomplete: Skipping search - value matches selectedValue');
                return;
            }

            if (value.length > 2) {
                console.log('PlaceAutocomplete: Starting search for:', value);
                setIsLoading(true);
                try {
                    let url = `/api/places?q=${encodeURIComponent(value)}`;

                    // Add location bias if available
                    if (cityLocation) {
                        url += `&location=${cityLocation.lat},${cityLocation.lng}`;
                        console.log('PlaceAutocomplete: Using city location bias:', cityLocation);
                    } else if (cityName) {
                        url += `&city=${encodeURIComponent(cityName)}`;
                        console.log('PlaceAutocomplete: Using city name bias:', cityName);
                    }

                    console.log('PlaceAutocomplete: Fetching from URL:', url);
                    const response = await fetch(url);
                    console.log('PlaceAutocomplete: Response status:', response.status);

                    if (response.ok) {
                        const places = await response.json();
                        console.log('PlaceAutocomplete: Places found:', places);
                        setFilteredPlaces(places);
                        setIsOpen(places.length > 0);
                        setHighlightedIndex(-1);
                    } else {
                        const errorText = await response.text();
                        console.error('PlaceAutocomplete: Places API response not ok:', response.status, errorText);
                        setFilteredPlaces([]);
                        setIsOpen(false);
                    }
                } catch (error) {
                    console.error('PlaceAutocomplete: Error searching places:', error);
                    setFilteredPlaces([]);
                    setIsOpen(false);
                } finally {
                    setIsLoading(false);
                }
            } else {
                console.log('PlaceAutocomplete: Value too short, clearing results');
                setFilteredPlaces([]);
                setIsOpen(false);
            }
        };

        const timeoutId = setTimeout(searchPlaces, 300); // Debounce search
        return () => clearTimeout(timeoutId);
    }, [value, selectedValue, cityLocation]);

    // Disable click outside handler temporarily to fix double-click issue
    // useEffect(() => {
    //     function handleClickOutside(event: MouseEvent) {
    //         if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
    //             setTimeout(() => {
    //                 setIsOpen(false);
    //                 setFilteredPlaces([]);
    //                 setHighlightedIndex(-1);
    //             }, 150); // Small delay to allow mousedown to process
    //         }
    //     }

    //     if (isOpen) {
    //         document.addEventListener('click', handleClickOutside);
    //         return () => document.removeEventListener('click', handleClickOutside);
    //     }
    // }, [isOpen]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        console.log('PlaceAutocomplete: Input changed:', newValue, 'current selectedValue:', selectedValue);

        // Clear selectedValue if user is typing something different
        if (newValue !== selectedValue) {
            console.log('PlaceAutocomplete: Clearing selectedValue because input changed');
            setSelectedValue('');
        }

        onChange(newValue);
    };

    const handleInputFocus = () => {
        // Open dropdown if we have a value and results
        if (value.length > 2) {
            // Trigger a search if we don't have current results
            if (filteredPlaces.length === 0) {
                // The useEffect will handle the search
            } else {
                setIsOpen(true);
            }
        }
    };

    const handlePlaceSelect = (place: PlaceData) => {
        console.log('PlaceAutocomplete: handlePlaceSelect called for:', place.name);
        // Set selectedValue to the place name (what shows in input)
        setSelectedValue(place.name);
        // Set input to show just the place name
        onChange(place.name);
        setIsOpen(false);
        setHighlightedIndex(-1);
        setFilteredPlaces([]);
        onPlaceSelect(place);
        inputRef.current?.blur();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!isOpen) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setHighlightedIndex(prev =>
                    prev < filteredPlaces.length - 1 ? prev + 1 : prev
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setHighlightedIndex(prev => prev > 0 ? prev - 1 : prev);
                break;
            case 'Enter':
                e.preventDefault();
                if (highlightedIndex >= 0 && highlightedIndex < filteredPlaces.length) {
                    handlePlaceSelect(filteredPlaces[highlightedIndex]);
                }
                break;
            case 'Escape':
                setIsOpen(false);
                setFilteredPlaces([]);
                inputRef.current?.blur();
                break;
        }
    };

    const getPlaceTypeIcon = (types: string[]) => {
        if (types.includes('restaurant') || types.includes('food')) return '🍽️';
        if (types.includes('cafe')) return '☕';
        if (types.includes('bar')) return '🍸';
        if (types.includes('gym')) return '🏋️';
        if (types.includes('park')) return '🌳';
        if (types.includes('store') || types.includes('shopping_mall')) return '🛍️';
        return '📍';
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={handleInputChange}
                onFocus={handleInputFocus}
                onBlur={() => {
                    // Close dropdown when input loses focus, but with a delay to allow clicks
                    setTimeout(() => {
                        setIsOpen(false);
                        setFilteredPlaces([]);
                        setHighlightedIndex(-1);
                    }, 200);
                }}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                className={className}
                autoComplete="off"
            />

            {isOpen && (
                <div className="absolute z-[9999] w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {isLoading ? (
                        <div className="px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
                            <div className="animate-spin h-4 w-4 border-2 border-gray-300 border-t-purple-500 rounded-full"></div>
                            Searching places...
                        </div>
                    ) : filteredPlaces.length > 0 ? (
                        filteredPlaces.map((place, index) => (
                            <div
                                key={place.placeId}
                                onMouseDown={(e) => {
                                    console.log('PlaceAutocomplete: mousedown on:', place.name);
                                    e.preventDefault(); // Prevent input from losing focus
                                    e.stopPropagation();
                                    handlePlaceSelect(place);
                                }}
                                className={`w-full px-4 py-3 text-left hover:bg-purple-50 cursor-pointer transition-colors ${index === highlightedIndex ? 'bg-purple-50' : ''
                                    } ${index === 0 ? 'rounded-t-lg' : ''} ${index === filteredPlaces.length - 1 ? 'rounded-b-lg' : ''}`}
                                onMouseEnter={() => setHighlightedIndex(index)}
                            >
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                        <span className="text-sm">{getPlaceTypeIcon(place.types)}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="font-medium text-gray-900 truncate">{place.name}</div>
                                        <div className="text-sm text-gray-500 truncate">{place.address}</div>
                                        {place.rating && (
                                            <div className="flex items-center gap-1 mt-1">
                                                <span className="text-yellow-400">⭐</span>
                                                <span className="text-sm text-gray-600">
                                                    {place.rating.toFixed(1)}
                                                    {place.userRatingsTotal && (
                                                        <span className="text-gray-400"> ({place.userRatingsTotal})</span>
                                                    )}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="px-4 py-3 text-sm text-gray-500 text-center">
                            No places found
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}