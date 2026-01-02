'use client';

import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function ClearSessionPage() {
    const router = useRouter();

    const handleClearAll = async () => {
        try {
            // Sign out from NextAuth
            await signOut({ redirect: false });

            // Clear additional cookies via API
            await fetch('/api/auth/signout-all', { method: 'POST' });

            // Clear localStorage and sessionStorage
            if (typeof window !== 'undefined') {
                localStorage.clear();
                sessionStorage.clear();
            }

            // Redirect to home
            router.push('/');

            // Force page reload to clear any remaining state
            window.location.reload();
        } catch (error) {
            console.error('Error clearing session:', error);
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="max-w-md w-full mx-4">
                <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
                    <h1 className="text-2xl font-light text-gray-900 mb-4">Clear Session</h1>
                    <p className="text-gray-600 mb-6">
                        If you're experiencing authentication issues, click below to clear all session data and start fresh.
                    </p>
                    <button
                        onClick={handleClearAll}
                        className="bg-red-600 text-white px-6 py-3 rounded-md font-medium hover:bg-red-700 transition-colors"
                    >
                        Clear All Sessions
                    </button>
                    <div className="mt-4">
                        <button
                            onClick={() => router.push('/')}
                            className="text-gray-600 hover:text-gray-900 text-sm"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}