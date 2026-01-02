'use client';

import { useState } from 'react';
import AddCity from './AddCity';
import VisitedCitiesList from './VisitedCitiesList';

interface CityManagerProps {
    className?: string;
}

export default function CityManager({ className = '' }: CityManagerProps) {
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const handleCityAdded = () => {
        // Trigger a refresh of the cities list
        setRefreshTrigger(prev => prev + 1);
    };

    return (
        <div className={`space-y-6 ${className}`}>
            <AddCity onCityAdded={handleCityAdded} />
            <VisitedCitiesList refreshTrigger={refreshTrigger} />
        </div>
    );
}