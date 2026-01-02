'use client';

import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ResetAuthPage() {
    const router = useRouter();
    const [isClearing, setIsClearing] = useState(false);

    const handleReset = async () => {
        setIsClearing(true);

        try {
            // Step 1: Sign out from NextAuth
            await signOut({ redirect: false });

            // Step 2: Clear all possible NextAuth cookies manually
            const cookiesToClear = [
                'next-auth.session-token',
                '__Secure-next-auth.session-token',
                'next-auth.csrf-token',
                '__Host-next-auth.csrf-token',
                'next-auth.callback-url',
                '__Secure-next-auth.callback-url',
                'next-auth.pkce.code_verifier',
                '__Secure-next-auth.pkce.code_verifier',
            ];

            cookiesToClear.forEach(cookieName => {
                // Clear for current domain
                document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
                // Clear for secure cookies
                document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; secure;`;
                // Clear for different domains
                document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.localhost;`;
            });

            // Step 3: Clear all storage
            if (typeof window !== 'undefined') {
                localStorage.clear();
                sessionStorage.clear();
            }

            // Step 4: Wait a moment then redirect
            setTimeout(() => {
                window.location.href = '/';
            }, 1000);

        } catch (error) {
            console.error('Error resetting auth:', error);
            setIsClearing(false);
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="max-w-md w-full mx-4">
                <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
                    <h1 className="text-2xl font-light text-gray-900 mb-4">Reset Authentication</h1>
                    <p className="text-gray-600 mb-6">
                        This will completely clear all authentication data and cookies. Use this if you're experiencing login issues.
                    </p>

                    {isClearing ? (
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
                            <p className="text-gray-600">Clearing authentication data...</p>
                        </div>
                    ) : (
                        <>
                            <button
                                onClick={handleReset}
                                className="bg-red-600 text-white px-6 py-3 rounded-md font-medium hover:bg-red-700 transition-colors mb-4"
                            >
                                Reset Authentication
                            </button>
                            <div>
                                <button
                                    onClick={() => router.push('/')}
                                    className="text-gray-600 hover:text-gray-900 text-sm"
                                >
                                    Cancel
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </main>
    );
}