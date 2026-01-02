'use client';

import { useState } from 'react';

export default function AddTipPage() {
    const [tip, setTip] = useState('');
    const [place, setPlace] = useState('');
    const [city, setCity] = useState('');
    const [price, setPrice] = useState('');
    const [timing, setTiming] = useState('');

    return (
        <main className="min-h-screen bg-gray-50">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="mb-8">
                    <h1 className="text-3xl font-light text-gray-900 mb-2">Add a tip</h1>
                    <p className="text-gray-600">Share something useful for the next person</p>
                </div>

                <div className="bg-white p-8 rounded-lg border border-gray-200">
                    <form className="space-y-6">
                        {/* Place */}
                        <div>
                            <label htmlFor="place" className="block text-sm font-medium text-gray-700 mb-2">
                                Place name
                            </label>
                            <input
                                type="text"
                                id="place"
                                value={place}
                                onChange={(e) => setPlace(e.target.value)}
                                placeholder="Coconut ice cream stall"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                            />
                        </div>

                        {/* City */}
                        <div>
                            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                                City
                            </label>
                            <input
                                type="text"
                                id="city"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                placeholder="Ubud, Bali"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                            />
                        </div>

                        {/* Tip */}
                        <div>
                            <label htmlFor="tip" className="block text-sm font-medium text-gray-700 mb-2">
                                Your tip
                            </label>
                            <textarea
                                id="tip"
                                rows={3}
                                value={tip}
                                onChange={(e) => setTip(e.target.value)}
                                placeholder="Get the coconut ice cream for 45k IDR. Worth it."
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500 resize-none"
                            />
                            <p className="text-xs text-gray-500 mt-1">Keep it short and useful</p>
                        </div>

                        {/* Optional details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                                    Price (optional)
                                </label>
                                <input
                                    type="text"
                                    id="price"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    placeholder="45k IDR"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="timing" className="block text-sm font-medium text-gray-700 mb-2">
                                    Best time (optional)
                                </label>
                                <input
                                    type="text"
                                    id="timing"
                                    value={timing}
                                    onChange={(e) => setTiming(e.target.value)}
                                    placeholder="4-6pm"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                                />
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full bg-gray-900 text-white py-3 px-4 rounded-md font-medium hover:bg-gray-800 transition-colors"
                            >
                                Share tip
                            </button>
                        </div>
                    </form>
                </div>

                {/* Guidelines */}
                <div className="mt-8 p-6 bg-gray-100 rounded-lg">
                    <h3 className="text-sm font-medium text-gray-900 mb-3">What makes a good tip?</h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Specific and actionable</li>
                        <li>• Based on your actual experience</li>
                        <li>• Useful for solo travelers</li>
                        <li>• Not promotional or sponsored</li>
                    </ul>
                </div>
            </div>
        </main>
    );
}