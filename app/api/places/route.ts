import { NextRequest, NextResponse } from 'next/server';

interface PlaceResult {
    place_id: string;
    name: string;
    formatted_address: string;
    geometry: {
        location: {
            lat: number;
            lng: number;
        };
    };
    types: string[];
    business_status?: string;
    rating?: number;
    user_ratings_total?: number;
    photos?: Array<{
        photo_reference: string;
        height: number;
        width: number;
    }>;
}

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

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const query = searchParams.get('q');
        const location = searchParams.get('location'); // Optional: lat,lng for biased results
        const cityName = searchParams.get('city'); // Optional: city name for text-based biasing

        if (!query || query.length < 2) {
            return NextResponse.json([]);
        }

        const apiKey = process.env.GOOGLE_PLACES_API_KEY;
        if (!apiKey) {
            console.error('Google Places API key not configured');
            return NextResponse.json({ error: 'Places API not configured' }, { status: 500 });
        }

        // Build the search query - include city name if no coordinates available
        let searchQuery = query;
        if (!location && cityName) {
            searchQuery = `${query} in ${cityName}`;
            console.log('Places API: Using city-biased search:', searchQuery);
        }

        // Build the Places API URL
        let url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(searchQuery)}&key=${apiKey}`;

        // Add location bias if provided
        if (location) {
            url += `&location=${location}&radius=50000`; // 50km radius
            console.log('Places API: Using coordinate-biased search with location:', location);
        }

        // Limit to establishments (restaurants, cafes, etc.)
        url += '&type=establishment';

        const response = await fetch(url);

        if (!response.ok) {
            console.error('Google Places API error:', response.status, response.statusText);
            return NextResponse.json({ error: 'Places API request failed' }, { status: 500 });
        }

        const data = await response.json();

        if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
            console.error('Google Places API status:', data.status, data.error_message);
            return NextResponse.json({ error: data.error_message || 'Places API error' }, { status: 500 });
        }

        // Transform the results
        const places: PlaceData[] = (data.results || [])
            .slice(0, 10) // Limit to 10 results
            .map((place: PlaceResult) => ({
                placeId: place.place_id,
                name: place.name,
                address: place.formatted_address,
                location: {
                    lat: place.geometry.location.lat,
                    lng: place.geometry.location.lng,
                },
                types: place.types,
                rating: place.rating,
                userRatingsTotal: place.user_ratings_total,
                photoReference: place.photos?.[0]?.photo_reference,
                display: `${place.name} - ${place.formatted_address}`,
            }));

        return NextResponse.json(places);
    } catch (error) {
        console.error('Places search error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}