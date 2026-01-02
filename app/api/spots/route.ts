import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user) {
            return NextResponse.json(
                { error: 'Authentication required' },
                { status: 401 }
            );
        }

        const userId = (session.user as any).id;

        const body = await request.json();
        const {
            name,
            category,
            notes,
            conditions,
            promoText,
            instagramUrl,
            websiteUrl,
            cityId,
            // Google Places data
            googlePlaceId,
            address,
            latitude,
            longitude,
            googleRating,
            googleRatingCount,
            placeTypes,
            googleMapsUrl
        } = body;

        // Validate required fields
        if (!name?.trim()) {
            return NextResponse.json(
                { error: 'Spot name is required' },
                { status: 400 }
            );
        }

        if (!category) {
            return NextResponse.json(
                { error: 'Category is required' },
                { status: 400 }
            );
        }

        // Validate category
        const validCategories = ['FOOD', 'WORK', 'FITNESS'];
        if (!validCategories.includes(category)) {
            return NextResponse.json(
                { error: 'Invalid category' },
                { status: 400 }
            );
        }

        // If cityId is provided, verify it belongs to the user
        if (cityId) {
            const city = await prisma.visitedCity.findFirst({
                where: {
                    id: cityId,
                    userId: userId,
                },
            });

            if (!city) {
                return NextResponse.json(
                    { error: 'City not found or access denied' },
                    { status: 404 }
                );
            }
        }

        // Create the spot
        const spot = await prisma.spot.create({
            data: {
                name: name.trim(),
                category,
                notes: Array.isArray(notes) ? notes.filter(n => n?.trim()) : [],
                conditions: Array.isArray(conditions) ? conditions.filter(c => c?.trim()) : [],
                promoText: promoText?.trim() || null,

                // Google Places data
                googlePlaceId: googlePlaceId?.trim() || null,
                address: address?.trim() || null,
                latitude: latitude || null,
                longitude: longitude || null,
                googleRating: googleRating || null,
                googleRatingCount: googleRatingCount || null,
                placeTypes: Array.isArray(placeTypes) ? placeTypes : [],
                googleMapsUrl: googleMapsUrl?.trim() || null,

                // User-provided links
                instagramUrl: instagramUrl?.trim() || null,
                websiteUrl: websiteUrl?.trim() || null,

                userId: userId,
                cityId: cityId || null,
            },
            include: {
                city: {
                    select: {
                        city: true,
                    },
                },
                user: {
                    select: {
                        name: true,
                        username: true,
                    },
                },
            },
        });

        return NextResponse.json(spot);
    } catch (error) {
        console.error('Error creating spot:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

export async function GET(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user) {
            return NextResponse.json(
                { error: 'Authentication required' },
                { status: 401 }
            );
        }

        const userId = (session.user as any).id;

        const { searchParams } = new URL(request.url);
        const cityId = searchParams.get('cityId');
        const category = searchParams.get('category');
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');
        const offset = (page - 1) * limit;

        const where: any = {
            userId: userId,
        };

        if (cityId) {
            where.cityId = cityId;
        }

        if (category) {
            where.category = category;
        }

        const spots = await prisma.spot.findMany({
            where,
            include: {
                city: {
                    select: {
                        city: true,
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
            skip: offset,
            take: limit,
        });

        // Get total count for pagination
        const totalCount = await prisma.spot.count({ where });
        const hasMore = offset + limit < totalCount;

        return NextResponse.json({
            spots,
            hasMore,
            totalCount,
            page,
            limit,
        });
    } catch (error) {
        console.error('Error fetching spots:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}