'use client';

import LogSpot from '@/components/LogSpot';
import SpotsList from '@/components/SpotsList';

export default function LogSpotPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Log a Spot</h1>
                    <p className="text-gray-600">Share great places you've discovered</p>
                </div>

                <div className="space-y-8">
                    <LogSpot />
                    <SpotsList />
                </div>
            </div>
        </div>
    );
}