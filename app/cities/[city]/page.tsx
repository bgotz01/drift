interface CityPageProps {
    params: Promise<{
        city: string;
    }>;
}

// City data - in a real app this would come from a database
const CITY_DATA: Record<string, any> = {
    'bali': {
        name: 'Bali',
        country: 'Indonesia',
        description: 'Tropical paradise with stunning beaches and rich culture',
        heroImage: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=1200&h=800&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Beach', 'Culture', 'Tropical'],
        longDescription: 'Bali is a province of Indonesia and the westernmost of the Lesser Sunda Islands. Located east of Java and west of Lombok, the province includes the island of Bali and a few smaller neighbouring islands, notably Nusa Penida, Nusa Lembongan, and Nusa Ceningan.',
        highlights: ['Beautiful beaches', 'Rich Hindu culture', 'Stunning rice terraces', 'Vibrant nightlife', 'Affordable living'],
        climate: 'Tropical climate with warm temperatures year-round',
        population: '4.3 million'
    },
    'tokyo': {
        name: 'Tokyo',
        country: 'Japan',
        description: 'Modern metropolis blending tradition with innovation',
        heroImage: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&h=800&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Urban', 'Technology', 'Culture'],
        longDescription: 'Tokyo, officially the Tokyo Metropolis, is the capital and most populous prefecture of Japan. Located at the head of Tokyo Bay, the prefecture forms part of the Kantō region on the central Pacific coast of Japan\'s main island of Honshu.',
        highlights: ['World-class technology', 'Amazing food scene', 'Efficient public transport', 'Rich cultural heritage', 'Modern architecture'],
        climate: 'Humid subtropical climate with hot summers and mild winters',
        population: '14 million'
    },
    'paris': {
        name: 'Paris',
        country: 'France',
        description: 'City of lights, art, and romance',
        heroImage: 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=1200&h=800&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Art', 'Romance', 'History'],
        longDescription: 'Paris is the capital and most populous city of France. Since the 17th century, Paris has been one of Europe\'s major centres of finance, diplomacy, commerce, fashion, gastronomy, science, and arts.',
        highlights: ['World-famous museums', 'Iconic architecture', 'Culinary excellence', 'Fashion capital', 'Rich history'],
        climate: 'Oceanic climate with mild temperatures and moderate rainfall',
        population: '2.1 million'
    },
    'new-york': {
        name: 'New York',
        country: 'United States',
        description: 'The city that never sleeps',
        heroImage: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200&h=800&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Urban', 'Business', 'Culture'],
        longDescription: 'New York City comprises 5 boroughs sitting where the Hudson River meets the Atlantic Ocean. At its core is Manhattan, a densely populated borough that\'s among the world\'s major commercial, financial and cultural centers.',
        highlights: ['Financial hub', 'Broadway shows', 'Diverse neighborhoods', 'World-class dining', 'Central Park'],
        climate: 'Humid subtropical climate with hot summers and cold winters',
        population: '8.3 million'
    },
    'london': {
        name: 'London',
        country: 'United Kingdom',
        description: 'Historic capital with royal heritage',
        heroImage: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&h=800&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['History', 'Royal', 'Culture'],
        longDescription: 'London is the capital and largest city of England and the United Kingdom. Standing on the River Thames in south-east England, London has been a major settlement for two millennia.',
        highlights: ['Royal palaces', 'Historic landmarks', 'World-class museums', 'Diverse culture', 'Financial center'],
        climate: 'Temperate oceanic climate with mild temperatures year-round',
        population: '9 million'
    },
    'barcelona': {
        name: 'Barcelona',
        country: 'Spain',
        description: 'Mediterranean charm with stunning architecture',
        heroImage: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=1200&h=800&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Architecture', 'Beach', 'Art'],
        longDescription: 'Barcelona is a city on the coast of northeastern Spain. It is the capital and largest city of the autonomous community of Catalonia, as well as the second most populous municipality of Spain.',
        highlights: ['Gaudí architecture', 'Mediterranean beaches', 'Vibrant nightlife', 'Gothic Quarter', 'Great food scene'],
        climate: 'Mediterranean climate with warm, dry summers and mild winters',
        population: '1.6 million'
    },
    'bangkok': {
        name: 'Bangkok',
        country: 'Thailand',
        description: 'Vibrant street life and golden temples',
        heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Street Food', 'Temples', 'Culture'],
        longDescription: 'Bangkok is the capital and most populous city of Thailand. Known in Thai as Krung Thep Maha Nakhon, Bangkok is a sprawling metropolis known for ornate shrines and vibrant street life.',
        highlights: ['Amazing street food', 'Golden temples', 'Floating markets', 'Affordable living', 'Rich culture'],
        climate: 'Tropical climate with high temperatures and humidity year-round',
        population: '10.5 million'
    },
    'dubai': {
        name: 'Dubai',
        country: 'UAE',
        description: 'Futuristic city in the desert',
        heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&h=800&fit=crop&crop=entropy&auto=format&q=80',
        tags: ['Luxury', 'Modern', 'Desert'],
        longDescription: 'Dubai is a city and emirate in the United Arab Emirates known for luxury shopping, ultramodern architecture and a lively nightlife scene. Burj Khalifa, an 830m-tall tower, dominates the skyscraper-filled skyline.',
        highlights: ['Luxury lifestyle', 'Modern architecture', 'Tax-free income', 'Desert adventures', 'World-class shopping'],
        climate: 'Desert climate with very hot summers and warm winters',
        population: '3.4 million'
    }
};

export default async function CityPage({ params }: CityPageProps) {
    const { city } = await params;
    const cityData = CITY_DATA[city];

    if (!cityData) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">City Not Found</h1>
                    <p className="text-gray-600 mb-8">The city you're looking for doesn't exist in our database.</p>
                    <a
                        href="/cities"
                        className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                        Back to Cities
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative h-96 overflow-hidden">
                <img
                    src={cityData.heroImage}
                    alt={`${cityData.name}, ${cityData.country}`}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                        <h1 className="text-5xl font-bold mb-4">{cityData.name}</h1>
                        <p className="text-xl mb-6">{cityData.country}</p>
                        <div className="flex justify-center gap-3">
                            {cityData.tags.map((tag: string, index: number) => (
                                <span
                                    key={index}
                                    className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-4 py-12">
                {/* Description */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">About {cityData.name}</h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        {cityData.longDescription}
                    </p>
                    <p className="text-gray-600">
                        {cityData.description}
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Facts</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Population:</span>
                                <span className="font-medium">{cityData.population}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Climate:</span>
                                <span className="font-medium">Tropical</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Country:</span>
                                <span className="font-medium">{cityData.country}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">Climate</h3>
                        <p className="text-gray-700">{cityData.climate}</p>
                    </div>
                </div>

                {/* Highlights */}
                <div className="mb-12">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Visit {cityData.name}?</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        {cityData.highlights.map((highlight: string, index: number) => (
                            <div key={index} className="flex items-center space-x-3">
                                <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                                <span className="text-gray-700">{highlight}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Back Button */}
                <div className="text-center">
                    <a
                        href="/cities"
                        className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to All Cities
                    </a>
                </div>
            </div>
        </div>
    );
}

export async function generateStaticParams() {
    return [
        { city: 'bali' },
        { city: 'tokyo' },
        { city: 'paris' },
        { city: 'new-york' },
        { city: 'london' },
        { city: 'barcelona' },
        { city: 'bangkok' },
        { city: 'dubai' },
    ];
}