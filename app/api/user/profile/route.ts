import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../../lib/auth';
import { prisma } from '../../../../lib/prisma';

export async function GET() {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
            select: {
                id: true,
                name: true,
                email: true,
                username: true,
                currentCity: true,
                bio: true,
                firstSoloTrip: true,
                longestStayPlace: true,
                wantToVisit: true,
                instagramHandle: true,
                instagramPublic: true,
                twitterHandle: true,
                twitterPublic: true,
                youtubeHandle: true,
                youtubePublic: true,
                websiteUrl: true,
                websitePublic: true,
            }
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json(user);
    } catch (error) {
        console.error('Profile fetch error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function PUT(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const data = await request.json();
        const {
            name,
            username,
            currentCity,
            bio,
            firstSoloTrip,
            longestStayPlace,
            wantToVisit,
            instagramHandle,
            instagramPublic,
            twitterHandle,
            twitterPublic,
            youtubeHandle,
            youtubePublic,
            websiteUrl,
            websitePublic,
        } = data;

        // Check if username is already taken by another user
        if (username) {
            const existingUser = await prisma.user.findUnique({
                where: { username }
            });

            if (existingUser && existingUser.email !== session.user.email) {
                return NextResponse.json({ error: 'Username already taken' }, { status: 400 });
            }
        }

        const updatedUser = await prisma.user.update({
            where: { email: session.user.email },
            data: {
                name: name || null,
                username: username || null,
                currentCity: currentCity || null,
                bio: bio || null,
                firstSoloTrip: firstSoloTrip || null,
                longestStayPlace: longestStayPlace || null,
                wantToVisit: wantToVisit || null,
                instagramHandle: instagramHandle || null,
                instagramPublic: Boolean(instagramPublic),
                twitterHandle: twitterHandle || null,
                twitterPublic: Boolean(twitterPublic),
                youtubeHandle: youtubeHandle || null,
                youtubePublic: Boolean(youtubePublic),
                websiteUrl: websiteUrl || null,
                websitePublic: Boolean(websitePublic),
            }
        });

        return NextResponse.json({ success: true, user: updatedUser });
    } catch (error) {
        console.error('Profile update error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}