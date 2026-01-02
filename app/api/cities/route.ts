import { NextRequest, NextResponse } from 'next/server';

// Let's go back to our curated list since external libraries are causing issues
const CITIES_DATABASE = [
    // Popular travel destinations
    { name: 'Bali', country: 'Indonesia', state: null, display: 'Bali, Indonesia' },
    { name: 'Bangkok', country: 'Thailand', state: null, display: 'Bangkok, Thailand' },
    { name: 'Tokyo', country: 'Japan', state: null, display: 'Tokyo, Japan' },
    { name: 'London', country: 'United Kingdom', state: null, display: 'London, United Kingdom' },
    { name: 'Paris', country: 'France', state: null, display: 'Paris, France' },
    { name: 'New York', country: 'United States', state: 'NY', display: 'New York, NY, United States' },
    { name: 'Los Angeles', country: 'United States', state: 'CA', display: 'Los Angeles, CA, United States' },
    { name: 'Berlin', country: 'Germany', state: null, display: 'Berlin, Germany' },
    { name: 'Amsterdam', country: 'Netherlands', state: null, display: 'Amsterdam, Netherlands' },
    { name: 'Barcelona', country: 'Spain', state: null, display: 'Barcelona, Spain' },
    { name: 'Madrid', country: 'Spain', state: null, display: 'Madrid, Spain' },
    { name: 'Seville', country: 'Spain', state: null, display: 'Seville, Spain' },
    { name: 'Rome', country: 'Italy', state: null, display: 'Rome, Italy' },
    { name: 'Milan', country: 'Italy', state: null, display: 'Milan, Italy' },
    { name: 'Florence', country: 'Italy', state: null, display: 'Florence, Italy' },
    { name: 'Venice', country: 'Italy', state: null, display: 'Venice, Italy' },
    { name: 'Prague', country: 'Czech Republic', state: null, display: 'Prague, Czech Republic' },
    { name: 'Vienna', country: 'Austria', state: null, display: 'Vienna, Austria' },
    { name: 'Budapest', country: 'Hungary', state: null, display: 'Budapest, Hungary' },
    { name: 'Istanbul', country: 'Turkey', state: null, display: 'Istanbul, Turkey' },
    { name: 'Dubai', country: 'UAE', state: null, display: 'Dubai, UAE' },
    { name: 'Singapore', country: 'Singapore', state: null, display: 'Singapore' },
    { name: 'Hong Kong', country: 'Hong Kong', state: null, display: 'Hong Kong' },
    { name: 'Chiang Mai', country: 'Thailand', state: null, display: 'Chiang Mai, Thailand' },
    { name: 'Ho Chi Minh City', country: 'Vietnam', state: null, display: 'Ho Chi Minh City, Vietnam' },
    { name: 'Hanoi', country: 'Vietnam', state: null, display: 'Hanoi, Vietnam' },
    { name: 'Ubud', country: 'Indonesia', state: 'Bali', display: 'Ubud, Bali, Indonesia' },
    { name: 'Canggu', country: 'Indonesia', state: 'Bali', display: 'Canggu, Bali, Indonesia' },
    { name: 'Seminyak', country: 'Indonesia', state: 'Bali', display: 'Seminyak, Bali, Indonesia' },
    { name: 'Kuta', country: 'Indonesia', state: 'Bali', display: 'Kuta, Bali, Indonesia' },
    { name: 'Jakarta', country: 'Indonesia', state: null, display: 'Jakarta, Indonesia' },
    { name: 'Kuala Lumpur', country: 'Malaysia', state: null, display: 'Kuala Lumpur, Malaysia' },
    { name: 'Mumbai', country: 'India', state: null, display: 'Mumbai, India' },
    { name: 'Delhi', country: 'India', state: null, display: 'Delhi, India' },
    { name: 'Goa', country: 'India', state: null, display: 'Goa, India' },
    { name: 'Sydney', country: 'Australia', state: 'NSW', display: 'Sydney, NSW, Australia' },
    { name: 'Melbourne', country: 'Australia', state: 'VIC', display: 'Melbourne, VIC, Australia' },
    { name: 'Toronto', country: 'Canada', state: 'ON', display: 'Toronto, ON, Canada' },
    { name: 'Vancouver', country: 'Canada', state: 'BC', display: 'Vancouver, BC, Canada' },
    { name: 'Mexico City', country: 'Mexico', state: null, display: 'Mexico City, Mexico' },
    { name: 'Playa del Carmen', country: 'Mexico', state: null, display: 'Playa del Carmen, Mexico' },
    { name: 'Medellín', country: 'Colombia', state: null, display: 'Medellín, Colombia' },
    { name: 'Bogotá', country: 'Colombia', state: null, display: 'Bogotá, Colombia' },
    { name: 'Buenos Aires', country: 'Argentina', state: null, display: 'Buenos Aires, Argentina' },
    { name: 'São Paulo', country: 'Brazil', state: null, display: 'São Paulo, Brazil' },
    { name: 'Rio de Janeiro', country: 'Brazil', state: null, display: 'Rio de Janeiro, Brazil' },
    { name: 'Cape Town', country: 'South Africa', state: null, display: 'Cape Town, South Africa' },
    { name: 'Marrakech', country: 'Morocco', state: null, display: 'Marrakech, Morocco' },
    { name: 'Cairo', country: 'Egypt', state: null, display: 'Cairo, Egypt' },
    { name: 'Lisbon', country: 'Portugal', state: null, display: 'Lisbon, Portugal' },
    { name: 'Porto', country: 'Portugal', state: null, display: 'Porto, Portugal' },
    { name: 'Athens', country: 'Greece', state: null, display: 'Athens, Greece' },
    { name: 'Stockholm', country: 'Sweden', state: null, display: 'Stockholm, Sweden' },
    { name: 'Copenhagen', country: 'Denmark', state: null, display: 'Copenhagen, Denmark' },
    { name: 'Oslo', country: 'Norway', state: null, display: 'Oslo, Norway' },
    { name: 'Helsinki', country: 'Finland', state: null, display: 'Helsinki, Finland' },
    { name: 'Reykjavik', country: 'Iceland', state: null, display: 'Reykjavik, Iceland' },
    { name: 'Ibiza', country: 'Spain', state: null, display: 'Ibiza, Spain' },
    { name: 'Mykonos', country: 'Greece', state: null, display: 'Mykonos, Greece' },
    { name: 'Santorini', country: 'Greece', state: null, display: 'Santorini, Greece' },
    { name: 'Phuket', country: 'Thailand', state: null, display: 'Phuket, Thailand' },

    // Additional major cities
    { name: 'Chicago', country: 'United States', state: 'IL', display: 'Chicago, IL, United States' },
    { name: 'San Francisco', country: 'United States', state: 'CA', display: 'San Francisco, CA, United States' },
    { name: 'Miami', country: 'United States', state: 'FL', display: 'Miami, FL, United States' },
    { name: 'Las Vegas', country: 'United States', state: 'NV', display: 'Las Vegas, NV, United States' },
    { name: 'Seattle', country: 'United States', state: 'WA', display: 'Seattle, WA, United States' },
    { name: 'Boston', country: 'United States', state: 'MA', display: 'Boston, MA, United States' },
    { name: 'Austin', country: 'United States', state: 'TX', display: 'Austin, TX, United States' },
    { name: 'Montreal', country: 'Canada', state: 'QC', display: 'Montreal, QC, Canada' },
    { name: 'Edinburgh', country: 'United Kingdom', state: null, display: 'Edinburgh, United Kingdom' },
    { name: 'Dublin', country: 'Ireland', state: null, display: 'Dublin, Ireland' },
    { name: 'Zurich', country: 'Switzerland', state: null, display: 'Zurich, Switzerland' },
    { name: 'Geneva', country: 'Switzerland', state: null, display: 'Geneva, Switzerland' },
    { name: 'Brussels', country: 'Belgium', state: null, display: 'Brussels, Belgium' },
    { name: 'Luxembourg', country: 'Luxembourg', state: null, display: 'Luxembourg, Luxembourg' },
    { name: 'Monaco', country: 'Monaco', state: null, display: 'Monaco' },
    { name: 'Nice', country: 'France', state: null, display: 'Nice, France' },
    { name: 'Lyon', country: 'France', state: null, display: 'Lyon, France' },
    { name: 'Marseille', country: 'France', state: null, display: 'Marseille, France' },
    { name: 'Munich', country: 'Germany', state: null, display: 'Munich, Germany' },
    { name: 'Hamburg', country: 'Germany', state: null, display: 'Hamburg, Germany' },
    { name: 'Frankfurt', country: 'Germany', state: null, display: 'Frankfurt, Germany' },
    { name: 'Cologne', country: 'Germany', state: null, display: 'Cologne, Germany' },
    { name: 'Naples', country: 'Italy', state: null, display: 'Naples, Italy' },
    { name: 'Bologna', country: 'Italy', state: null, display: 'Bologna, Italy' },
    { name: 'Palermo', country: 'Italy', state: null, display: 'Palermo, Italy' },
    { name: 'Valencia', country: 'Spain', state: null, display: 'Valencia, Spain' },
    { name: 'Bilbao', country: 'Spain', state: null, display: 'Bilbao, Spain' },
    { name: 'Granada', country: 'Spain', state: null, display: 'Granada, Spain' },
    { name: 'Córdoba', country: 'Spain', state: null, display: 'Córdoba, Spain' },
    { name: 'Kyoto', country: 'Japan', state: null, display: 'Kyoto, Japan' },
    { name: 'Osaka', country: 'Japan', state: null, display: 'Osaka, Japan' },
    { name: 'Hiroshima', country: 'Japan', state: null, display: 'Hiroshima, Japan' },
    { name: 'Seoul', country: 'South Korea', state: null, display: 'Seoul, South Korea' },
    { name: 'Busan', country: 'South Korea', state: null, display: 'Busan, South Korea' },
    { name: 'Taipei', country: 'Taiwan', state: null, display: 'Taipei, Taiwan' },
    { name: 'Manila', country: 'Philippines', state: null, display: 'Manila, Philippines' },
    { name: 'Cebu', country: 'Philippines', state: null, display: 'Cebu, Philippines' },
    { name: 'Boracay', country: 'Philippines', state: null, display: 'Boracay, Philippines' },
    { name: 'Palawan', country: 'Philippines', state: null, display: 'Palawan, Philippines' },
];

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const query = searchParams.get('q');

        if (!query || query.length < 2) {
            return NextResponse.json([]);
        }

        const searchTerm = query.toLowerCase();

        // Search through our curated cities database
        const results = CITIES_DATABASE.filter(city =>
            city.name.toLowerCase().startsWith(searchTerm) ||
            city.display.toLowerCase().includes(searchTerm) ||
            city.country.toLowerCase().includes(searchTerm)
        ).slice(0, 10);

        return NextResponse.json(results);
    } catch (error) {
        console.error('Cities search error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}