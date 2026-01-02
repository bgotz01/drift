import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../lib/auth';
import { prisma } from '../../../lib/prisma';

export async function GET() {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const users = await prisma.user.findMany({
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
                // Include visited cities count
                _count: {
                    select: {
                        visitedCities: true,
                        spots: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        // Filter out sensitive data and only show public social media
        const publicUsers = users.map(user => ({
            ...user,
            instagramHandle: user.instagramPublic ? user.instagramHandle : null,
            twitterHandle: user.twitterPublic ? user.twitterHandle : null,
            youtubeHandle: user.youtubePublic ? user.youtubeHandle : null,
            websiteUrl: user.websitePublic ? user.websiteUrl : null,
        }));

        return NextResponse.json(publicUsers);
    } catch (error) {
        console.error('Drifters fetch error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}