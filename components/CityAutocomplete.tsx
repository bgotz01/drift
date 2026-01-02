'use client';

import { useState, useRef, useEffect } from 'react';

interface CityData {
    name: string;
    country: string;
    state?: string;
    display: string;
}

interface CityAutocompleteProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
}

export default function CityAutocomplete({ value, onChange, placeholder, className }: CityAutocompleteProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [filteredCities, setFilteredCities] = useState<CityData[]>([]);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedValue, setSelectedValue] = useState<string>('');
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Initialize selectedValue with the initial value prop
    useEffect(() => {
        if (value && !selectedValue) {
            setSelectedValue(value);
        }
    }, [value, selectedValue]);

    useEffect(() => {
        const searchCities = async () => {
            console.log('searchCities called with value:', value, 'selectedValue:', selectedValue);

            // Don't search if this value was just selected from dropdown
            if (value === selectedValue) {
                console.log('Skipping search - value matches selectedValue');
                return;
            }

            if (value.length > 1) {
                console.log('Starting search for:', value);
                setIsLoading(true);
                try {
                    const response = await fetch(`/api/cities?q=${encodeURIComponent(value)}`);
                    if (response.ok) {
                        const cities = await response.json();
                        console.log('Cities found:', cities);
                        setFilteredCities(cities);
                        setIsOpen(cities.length > 0);
                        setHighlightedIndex(-1);
                    } else {
                        console.error('Cities API response not ok:', response.status);
                        setFilteredCities([]);
                        setIsOpen(false);
                    }
                } catch (error) {
                    console.error('Error searching cities:', error);
                    setFilteredCities([]);
                    setIsOpen(false);
                } finally {
                    setIsLoading(false);
                }
            } else {
                console.log('Value too short, clearing results');
                setFilteredCities([]);
                setIsOpen(false);
            }
        };

        const timeoutId = setTimeout(searchCities, 300); // Debounce search
        return () => clearTimeout(timeoutId);
    }, [value]);

    // Disable click outside handler - use onBlur instead
    // useEffect(() => {
    //     function handleClickOutside(event: MouseEvent) {
    //         // Only close if clicking outside and not on a dropdown item
    //         if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
    //             setTimeout(() => {
    //                 setIsOpen(false);
    //                 setFilteredCities([]);
    //                 setHighlightedIndex(-1);
    //             }, 150); // Small delay to allow click to register
    //         }
    //     }

    //     if (isOpen) {
    //         document.addEventListener('click', handleClickOutside);
    //         return () => document.removeEventListener('click', handleClickOutside);
    //     }
    // }, [isOpen]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        console.log('Input changed:', newValue, 'current selectedValue:', selectedValue);

        // Clear selectedValue if user is typing something different
        if (newValue !== selectedValue) {
            setSelectedValue('');
        }

        onChange(newValue);
    };

    const handleInputFocus = () => {
        // Open dropdown if we have a value and results
        if (value.length > 1) {
            // Trigger a search if we don't have current results
            if (filteredCities.length === 0) {
                // The useEffect will handle the search
            } else {
                setIsOpen(true);
            }
        }
    };

    const handleCitySelect = (city: CityData) => {
        console.log('City selected:', city.display);
        setSelectedValue(city.display);
        onChange(city.display);
        setIsOpen(false);
        setHighlightedIndex(-1);
        setFilteredCities([]);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!isOpen) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setHighlightedIndex(prev =>
                    prev < filteredCities.length - 1 ? prev + 1 : prev
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setHighlightedIndex(prev => prev > 0 ? prev - 1 : prev);
                break;
            case 'Enter':
                e.preventDefault();
                if (highlightedIndex >= 0 && highlightedIndex < filteredCities.length) {
                    handleCitySelect(filteredCities[highlightedIndex]);
                }
                break;
            case 'Escape':
                setIsOpen(false);
                setFilteredCities([]);
                inputRef.current?.blur();
                break;
        }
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
                        setFilteredCities([]);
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
                            <div className="animate-spin h-4 w-4 border-2 border-gray-300 border-t-blue-500 rounded-full"></div>
                            Searching...
                        </div>
                    ) : filteredCities.length > 0 ? (
                        filteredCities.map((city, index) => (
                            <div
                                key={city.display}
                                onMouseDown={(e) => {
                                    e.preventDefault(); // Prevent input from losing focus
                                }}
                                onClick={() => {
                                    console.log('Clicking city:', city.display);
                                    handleCitySelect(city);
                                }}
                                className={`w-full px-4 py-3 text-left hover:bg-blue-50 cursor-pointer transition-colors ${index === highlightedIndex ? 'bg-blue-50' : ''
                                    } ${index === 0 ? 'rounded-t-lg' : ''} ${index === filteredCities.length - 1 ? 'rounded-b-lg' : ''}`}
                                onMouseEnter={() => setHighlightedIndex(index)}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="font-medium text-gray-900">{city.name}</div>
                                        <div className="text-sm text-gray-500">
                                            {city.state ? `${city.state}, ${city.country}` : city.country}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="px-4 py-3 text-sm text-gray-500 text-center">
                            No cities found
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}