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
            select: { id: true }
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const visitedCities = await prisma.visitedCity.findMany({
            where: { userId: user.id },
            include: {
                _count: {
                    select: {
                        spots: true
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        return NextResponse.json(visitedCities);
    } catch (error) {
        console.error('Visited cities fetch error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
            select: { id: true }
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const data = await request.json();
        const { city, firstYear } = data;

        if (!city || typeof city !== 'string' || !city.trim()) {
            return NextResponse.json({ error: 'City is required' }, { status: 400 });
        }

        // Check if city already exists for this user
        const existingCity = await prisma.visitedCity.findUnique({
            where: {
                userId_city: {
                    userId: user.id,
                    city: city.trim()
                }
            }
        });

        if (existingCity) {
            return NextResponse.json({ error: 'You have already added this city' }, { status: 400 });
        }

        const visitedCity = await prisma.visitedCity.create({
            data: {
                userId: user.id,
                city: city.trim(),
                firstYear: firstYear || null,
            }
        });

        return NextResponse.json(visitedCity, { status: 201 });
    } catch (error) {
        console.error('Add visited city error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
            select: { id: true }
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const { searchParams } = new URL(request.url);
        const cityId = searchParams.get('id');

        if (!cityId) {
            return NextResponse.json({ error: 'City ID is required' }, { status: 400 });
        }

        // Verify the city belongs to the user
        const visitedCity = await prisma.visitedCity.findFirst({
            where: {
                id: cityId,
                userId: user.id
            }
        });

        if (!visitedCity) {
            return NextResponse.json({ error: 'City not found' }, { status: 404 });
        }

        await prisma.visitedCity.delete({
            where: { id: cityId }
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Delete visited city error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}