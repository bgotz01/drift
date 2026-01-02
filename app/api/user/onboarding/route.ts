import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../../lib/auth';
import { prisma } from '../../../../lib/prisma';

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { username, firstSoloTrip, longestStayPlace, wantToVisit } = await request.json();

        if (!username) {
            return NextResponse.json({ error: 'Username is required' }, { status: 400 });
        }

        // Check if username is already taken
        const existingUser = await prisma.user.findUnique({
            where: { username }
        });

        if (existingUser && existingUser.email !== session.user.email) {
            return NextResponse.json({ error: 'Username already taken' }, { status: 400 });
        }

        // Update user with onboarding data
        const updatedUser = await prisma.user.update({
            where: { email: session.user.email },
            data: {
                username,
                firstSoloTrip: firstSoloTrip || null,
                longestStayPlace: longestStayPlace || null,
                wantToVisit: wantToVisit || null,
            }
        });

        return NextResponse.json({ success: true, user: updatedUser });
    } catch (error) {
        console.error('Onboarding error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}