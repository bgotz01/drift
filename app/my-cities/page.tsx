'use client';

import { useState } from 'react';
import AddCity from '../../components/AddCity';
import MyCitiesGrid from '../../components/MyCitiesGrid';

export default function MyCitiesPage() {
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [showAddCity, setShowAddCity] = useState(false);

    const handleCityAdded = () => {
        // Trigger a refresh of the cities list
        setRefreshTrigger(prev => prev + 1);
        // Close the add city form
        setShowAddCity(false);
    };

    return (
        <main className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6 shadow-lg">
                        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">My Cities</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Track the places you've explored and log your favorite spots
                    </p>
                </div>

                {/* Add City Button - Centered */}
                <div className="text-center mb-8">
                    <button
                        onClick={() => setShowAddCity(!showAddCity)}
                        className={`${showAddCity
                                ? 'bg-gray-600 hover:bg-gray-700'
                                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                            } text-white px-8 py-4 rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 flex items-center gap-3 shadow-lg hover:shadow-xl mx-auto`}
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {showAddCity ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            )}
                        </svg>
                        {showAddCity ? 'Cancel' : 'Add a New City'}
                    </button>
                </div>

                {/* Add City Form - Expandable */}
                {showAddCity && (
                    <div className="max-w-2xl mx-auto mb-12">
                        <AddCity
                            onCityAdded={handleCityAdded}
                            className="shadow-lg"
                        />
                    </div>
                )}

                {/* Cities Grid */}
                <MyCitiesGrid refreshTrigger={refreshTrigger} />

                {/* Tips Section */}
                <div className="max-w-4xl mx-auto mt-16">
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-8">
                        <div className="text-center mb-6">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-blue-900 mb-2">Make the Most of Your Cities</h3>
                            <p className="text-blue-800">Turn your travel memories into helpful spots for others</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="text-center">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <span className="text-lg">🥐</span>
                                </div>
                                <h4 className="font-semibold text-blue-900 mb-2">Log Great Spots</h4>
                                <p className="text-sm text-blue-800">Share cafés, restaurants, and hidden gems you discovered</p>
                            </div>

                            <div className="text-center">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <span className="text-lg">📝</span>
                                </div>
                                <h4 className="font-semibold text-blue-900 mb-2">Add Context</h4>
                                <p className="text-sm text-blue-800">Include notes about timing, conditions, and special offers</p>
                            </div>

                            <div className="text-center">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <span className="text-lg">🌟</span>
                                </div>
                                <h4 className="font-semibold text-blue-900 mb-2">Help Others</h4>
                                <p className="text-sm text-blue-800">Your spots become valuable tips for fellow travelers</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}