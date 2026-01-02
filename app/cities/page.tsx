'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import CityCard from '@/components/CityCard';

interface City {
    name: string;
    country: string;
    state: string | null;
    display: string;
}

// Featured cities with high-quality images
const FEATURED_CITIES = [
    {
        name: 'Bali',
        country: 'Indonesia',
        description: 'Tropical paradise with stunning beaches and rich culture',
        image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Beach', 'Culture', 'Tropical'],
        slug: 'bali'
    },
    {
        name: 'Tokyo',
        country: 'Japan',
        description: 'Modern metropolis blending tradition with innovation',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Urban', 'Technology', 'Culture'],
        slug: 'tokyo'
    },
    {
        name: 'Paris',
        country: 'France',
        description: 'City of lights, art, and romance',
        image: 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Art', 'Romance', 'History'],
        slug: 'paris'
    },
    {
        name: 'New York',
        country: 'United States',
        description: 'The city that never sleeps',
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Urban', 'Business', 'Culture'],
        slug: 'new-york'
    },
    {
        name: 'London',
        country: 'United Kingdom',
        description: 'Historic capital with royal heritage',
        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['History', 'Royal', 'Culture'],
        slug: 'london'
    },
    {
        name: 'Barcelona',
        country: 'Spain',
        description: 'Mediterranean charm with stunning architecture',
        image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Architecture', 'Beach', 'Art'],
        slug: 'barcelona'
    },
    {
        name: 'Bangkok',
        country: 'Thailand',
        description: 'Vibrant street life and golden temples',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Street Food', 'Temples', 'Culture'],
        slug: 'bangkok'
    },
    {
        name: 'Dubai',
        country: 'UAE',
        description: 'Futuristic city in the desert',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Luxury', 'Modern', 'Desert'],
        slug: 'dubai'
    }
];

export default function CitiesPage() {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState<City[]>([]);
    const [isSearching, setIsSearching] = useState(false);

    useEffect(() => {
        if (searchTerm.length >= 2) {
            setIsSearching(true);
            const timeoutId = setTimeout(async () => {
                try {
                    const response = await fetch(`/api/cities?q=${encodeURIComponent(searchTerm)}`);
                    const results = await response.json();
                    setSearchResults(results);
                } catch (error) {
                    console.error('Search error:', error);
                    setSearchResults([]);
                } finally {
                    setIsSearching(false);
                }
            }, 300);

            return () => clearTimeout(timeoutId);
        } else {
            setSearchResults([]);
            setIsSearching(false);
        }
    }, [searchTerm]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Discover Amazing Cities
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Explore the world's most incredible destinations and find your next adventure
                    </p>
                </div>

                {/* Search Bar */}
                <div className="max-w-2xl mx-auto mb-12">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search for cities..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="block w-full pl-10 pr-3 py-4 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg shadow-lg"
                        />
                    </div>
                </div>

                {/* Search Results */}
                {searchTerm.length >= 2 && (
                    <div className="mb-12">
                        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Search Results</h2>
                        {isSearching ? (
                            <div className="flex justify-center py-8">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                            </div>
                        ) : searchResults.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {searchResults.map((city, index) => (
                                    <div
                                        key={index}
                                        className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100"
                                    >
                                        <div className="text-3xl mb-3">🌍</div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{city.name}</h3>
                                        <p className="text-gray-600 text-sm">{city.display}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <p className="text-gray-500">No cities found matching "{searchTerm}"</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Featured Cities */}
                <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
                        {searchTerm.length >= 2 ? 'Featured Destinations' : 'Popular Destinations'}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {FEATURED_CITIES.map((city, index) => (
                            <CityCard
                                key={index}
                                name={city.name}
                                country={city.country}
                                description={city.description}
                                image={city.image}
                                tags={city.tags}
                                onClick={() => router.push(`/cities/${city.slug}`)}
                            />
                        ))}
                    </div>
                </div>

                {/* Call to Action */}
                <div className="mt-16 text-center">
                    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto border border-gray-100">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            Can't find your dream destination?
                        </h3>
                        <p className="text-gray-600 mb-6">
                            Use our search feature to discover cities from around the world, or explore our curated collection of amazing destinations.
                        </p>
                        <button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 px-8 rounded-lg font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg">
                            Start Exploring
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}