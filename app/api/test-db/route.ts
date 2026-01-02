import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export async function GET() {
    try {
        // Test the database connection
        const userCount = await prisma.user.count();

        return NextResponse.json({
            success: true,
            message: 'Database connected successfully!',
            userCount
        });
    } catch (error) {
        console.error('Database connection error:', error);
        return NextResponse.json(
            { success: false, error: 'Database connection failed' },
            { status: 500 }
        );
    }
}