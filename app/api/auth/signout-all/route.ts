import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST() {
    try {
        // Clear all NextAuth cookies
        const cookieStore = await cookies();

        // List of common NextAuth cookie names
        const authCookies = [
            'next-auth.session-token',
            '__Secure-next-auth.session-token',
            'next-auth.csrf-token',
            '__Host-next-auth.csrf-token',
            'next-auth.callback-url',
            '__Secure-next-auth.callback-url',
        ];

        // Clear each cookie
        authCookies.forEach(cookieName => {
            try {
                cookieStore.delete(cookieName);
            } catch (error) {
                // Ignore errors for cookies that don't exist
            }
        });

        return NextResponse.json({ success: true, message: 'All sessions cleared' });
    } catch (error) {
        console.error('Error clearing sessions:', error);
        return NextResponse.json({ error: 'Failed to clear sessions' }, { status: 500 });
    }
}