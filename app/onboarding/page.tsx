'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import CityAutocomplete from '@/components/CityAutocomplete';
import CountryAutocomplete from '@/components/CountryAutocomplete';

export default function OnboardingPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        firstSoloTrip: '',
        longestStayPlace: '',
        wantToVisit: '',
        username: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const response = await fetch('/api/user/onboarding', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                router.push('/');
            } else {
                console.error('Onboarding failed');
            }
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSkip = () => {
        router.push('/');
    };

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login');
        }
    }, [status, router]);

    if (status === 'loading') {
        return (
            <main className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
                    <p className="mt-2 text-gray-600">Loading...</p>
                </div>
            </main>
        );
    }

    if (status === 'unauthenticated') {
        return null;
    }

    return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="max-w-lg w-full mx-4">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-light text-gray-900 mb-2">Welcome to DRIFT</h1>
                    <p className="text-gray-600">Tell us a bit about how you travel</p>
                </div>

                <div className="bg-white p-8 rounded-lg border border-gray-200">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Username */}
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                                Choose a username
                            </label>
                            <input
                                type="text"
                                id="username"
                                required
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                placeholder="traveler123"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                            />
                        </div>

                        {/* First solo trip */}
                        <div>
                            <label htmlFor="firstSoloTrip" className="block text-sm font-medium text-gray-700 mb-2">
                                Your first solo trip
                            </label>
                            <CityAutocomplete
                                value={formData.firstSoloTrip}
                                onChange={(value) => setFormData({ ...formData, firstSoloTrip: value })}
                                placeholder="Thailand"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                            />
                            <p className="text-xs text-gray-500 mt-1">Where did you go? (optional)</p>
                        </div>

                        {/* Longest stay */}
                        <div>
                            <label htmlFor="longestStayPlace" className="block text-sm font-medium text-gray-700 mb-2">
                                Where did you end up staying the longest?
                            </label>
                            <CityAutocomplete
                                value={formData.longestStayPlace}
                                onChange={(value) => setFormData({ ...formData, longestStayPlace: value })}
                                placeholder="Mexico City"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                            />
                            <p className="text-xs text-gray-500 mt-1">Country or city (optional)</p>
                        </div>

                        {/* Want to visit */}
                        <div>
                            <label htmlFor="wantToVisit" className="block text-sm font-medium text-gray-700 mb-2">
                                Where are you still drawn to?
                            </label>
                            <CountryAutocomplete
                                value={formData.wantToVisit}
                                onChange={(value) => setFormData({ ...formData, wantToVisit: value })}
                                placeholder="South America"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                            />
                            <p className="text-xs text-gray-500 mt-1">Region or part of the world (optional)</p>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-4">
                            <button
                                type="submit"
                                disabled={isLoading || !formData.username}
                                className="flex-1 bg-gray-900 text-white py-3 px-4 rounded-md font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Setting up...' : 'Complete setup'}
                            </button>
                            <button
                                type="button"
                                onClick={handleSkip}
                                className="flex-1 border border-gray-300 text-gray-700 py-3 px-4 rounded-md font-medium hover:bg-gray-50 transition-colors"
                            >
                                Skip for now
                            </button>
                        </div>
                    </form>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500">
                        These help us show you more relevant tips. You can always update them later.
                    </p>
                </div>
            </div>
        </main>
    );
}