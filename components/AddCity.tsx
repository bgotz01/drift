'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import CityAutocomplete from './CityAutocomplete';

interface AddCityProps {
    onCityAdded?: (city: string) => void;
    className?: string;
}

type SaveStatus = 'idle' | 'saving' | 'success' | 'error';

export default function AddCity({ onCityAdded, className = '' }: AddCityProps) {
    const { data: session } = useSession();
    const [selectedCity, setSelectedCity] = useState('');
    const [firstYear, setFirstYear] = useState('');
    const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!session) {
            setErrorMessage('Please log in to add cities');
            return;
        }

        if (!selectedCity.trim()) {
            setErrorMessage('Please select a city');
            return;
        }

        setSaveStatus('saving');
        setErrorMessage('');

        try {
            const response = await fetch('/api/user/visited-cities', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    city: selectedCity,
                    firstYear: firstYear ? parseInt(firstYear) : null,
                }),
            });

            if (response.ok) {
                setSaveStatus('success');

                // Reset form
                setSelectedCity('');
                setFirstYear('');

                // Call callback if provided
                if (onCityAdded) {
                    onCityAdded(selectedCity);
                }

                // Clear success message after 3 seconds
                setTimeout(() => {
                    setSaveStatus('idle');
                }, 3000);
            } else {
                const result = await response.json();
                setSaveStatus('error');
                setErrorMessage(result.error || 'Failed to add city');

                setTimeout(() => {
                    setSaveStatus('idle');
                    setErrorMessage('');
                }, 5000);
            }
        } catch (error) {
            console.error('Error adding city:', error);
            setSaveStatus('error');
            setErrorMessage('An error occurred while adding the city');

            setTimeout(() => {
                setSaveStatus('idle');
                setErrorMessage('');
            }, 5000);
        }
    };

    if (!session) {
        return (
            <div className={`bg-gray-50 border border-gray-200 rounded-lg p-6 text-center ${className}`}>
                <p className="text-gray-600">Please log in to add cities you've visited</p>
            </div>
        );
    }

    return (
        <div className={`bg-white border border-gray-200 rounded-xl shadow-sm p-8 ${className}`}>
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-gray-900">Add a city</h3>
                        <p className="text-sm text-gray-600">Track places you've explored</p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* City Selection */}
                <div>
                    <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-3">
                        Which city? <span className="text-red-500">*</span>
                    </label>
                    <CityAutocomplete
                        value={selectedCity}
                        onChange={setSelectedCity}
                        placeholder="Start typing a city name..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                    />
                </div>

                {/* First Year Visiting */}
                <div>
                    <label htmlFor="firstYear" className="block text-sm font-semibold text-gray-700 mb-3">
                        First year visiting
                        <span className="text-gray-400 font-normal ml-1">(optional)</span>
                    </label>
                    <input
                        type="number"
                        id="firstYear"
                        value={firstYear}
                        onChange={(e) => setFirstYear(e.target.value)}
                        placeholder="2023"
                        min="1900"
                        max={new Date().getFullYear()}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                    />
                </div>

                {/* Submit Button and Status */}
                <div className="flex items-center gap-4 pt-4">
                    <button
                        type="submit"
                        disabled={saveStatus === 'saving' || !selectedCity.trim()}
                        className="bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-600 flex items-center gap-2"
                    >
                        {saveStatus === 'saving' ? (
                            <>
                                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                                Adding...
                            </>
                        ) : (
                            <>
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                Add City
                            </>
                        )}
                    </button>

                    {/* Status Messages */}
                    {saveStatus === 'success' && (
                        <div className="flex items-center text-green-600 bg-green-50 px-4 py-2 rounded-lg">
                            <svg className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="font-medium">City added successfully!</span>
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