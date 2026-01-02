import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../../lib/auth';
import { prisma } from '../../../../lib/prisma';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ username: string }> }
) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { username } = await params;

        // Try to find user by username first, then by ID if username lookup fails
        let user = null;

        if (username) {
            // First try to find by username
            user = await prisma.user.findFirst({
                where: {
                    username: username,
                    NOT: {
                        username: null
                    }
                },
                select: {
                    id: true,
                    name: true,
                    username: true,
                    currentCity: true,
                    bio: true,
                    firstSoloTrip: true,
                    longestStayPlace: true,
                    wantToVisit: true,
                    // Only include public social media
                    instagramHandle: true,
                    instagramPublic: true,
                    twitterHandle: true,
                    twitterPublic: true,
                    youtubeHandle: true,
                    youtubePublic: true,
                    websiteUrl: true,
                    websitePublic: true,
                    createdAt: true,
                    // Include visited cities and spots
                    visitedCities: {
                        select: {
                            id: true,
                            city: true,
                            firstYear: true,
                            createdAt: true
                        },
                        orderBy: {
                            createdAt: 'desc'
                        }
                    },
                    spots: {
                        select: {
                            id: true,
                            name: true,
                            location: true,
                            notes: true,
                            category: true,
                            conditions: true,
                            promoText: true,
                            address: true,
                            googleRating: true,
                            googleRatingCount: true,
                            googleMapsUrl: true,
                            instagramUrl: true,
                            websiteUrl: true,
                            createdAt: true,
                            city: {
                                select: {
                                    city: true
                                }
                            }
                        },
                        orderBy: {
                            createdAt: 'desc'
                        }
                    },
                    _count: {
                        select: {
                            visitedCities: true,
                            spots: true
                        }
                    }
                }
            });

            // If not found by username, try by ID (in case the URL param is actually an ID)
            if (!user) {
                user = await prisma.user.findUnique({
                    where: { id: username },
                    select: {
                        id: true,
                        name: true,
                        username: true,
                        currentCity: true,
                        bio: true,
                        firstSoloTrip: true,
                        longestStayPlace: true,
                        wantToVisit: true,
                        // Only include public social media
                        instagramHandle: true,
                        instagramPublic: true,
                        twitterHandle: true,
                        twitterPublic: true,
                        youtubeHandle: true,
                        youtubePublic: true,
                        websiteUrl: true,
                        websitePublic: true,
                        createdAt: true,
                        // Include visited cities and spots
                        visitedCities: {
                            select: {
                                id: true,
                                city: true,
                                firstYear: true,
                                createdAt: true
                            },
                            orderBy: {
                                createdAt: 'desc'
                            }
                        },
                        spots: {
                            select: {
                                id: true,
                                name: true,
                                location: true,
                                notes: true,
                                category: true,
                                conditions: true,
                                promoText: true,
                                address: true,
                                googleRating: true,
                                googleRatingCount: true,
                                googleMapsUrl: true,
                                instagramUrl: true,
                                websiteUrl: true,
                                createdAt: true,
                                city: {
                                    select: {
                                        city: true
                                    }
                                }
                            },
                            orderBy: {
                                createdAt: 'desc'
                            }
                        },
                        _count: {
                            select: {
                                visitedCities: true,
                                spots: true
                            }
                        }
                    }
                });
            }
        }

        if (!user) {
            return NextResponse.json({ error: 'Drifter not found' }, { status: 404 });
        }

        // Filter out private social media
        const publicProfile = {
            ...user,
            instagramHandle: user.instagramPublic ? user.instagramHandle : null,
            twitterHandle: user.twitterPublic ? user.twitterHandle : null,
            youtubeHandle: user.youtubePublic ? user.youtubeHandle : null,
            websiteUrl: user.websitePublic ? user.websiteUrl : null,
        };

        return NextResponse.json(publicProfile);
    } catch (error) {
        console.error('Drifter profile fetch error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}