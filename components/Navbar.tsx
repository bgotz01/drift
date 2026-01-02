'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [currentCity, setCurrentCity] = useState<string>('');
    const { data: session } = useSession();
    const profileRef = useRef<HTMLDivElement>(null);

    // Close profile dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Fetch user's current city
    useEffect(() => {
        if (session) {
            fetch('/api/user/profile')
                .then(res => res.json())
                .then(data => {
                    if (data.currentCity) {
                        setCurrentCity(data.currentCity);
                    }
                })
                .catch(console.error);
        }
    }, [session]);

    return (
        <nav className="bg-white border-b border-gray-200">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-xl font-light text-gray-900 tracking-wide">
                            DRIFT
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link
                                href="/cities"
                                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
                            >
                                Cities
                            </Link>
                            <Link
                                href="/my-cities"
                                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
                            >
                                My Cities
                            </Link>
                            <Link
                                href="/drifters"
                                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
                            >
                                Drifters
                            </Link>
                            <Link
                                href="/tips"
                                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
                            >
                                Tips
                            </Link>
                            <Link
                                href="/add"
                                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
                            >
                                Add a tip
                            </Link>
                            <Link
                                href="/log-spot"
                                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
                            >
                                Log Spot
                            </Link>
                        </div>
                    </div>

                    {/* Desktop CTA Buttons */}
                    <div className="hidden md:flex items-center space-x-4">
                        {session ? (
                            <div className="relative" ref={profileRef}>
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
                                >
                                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                                        {session.user?.image ? (
                                            <img
                                                src={session.user.image}
                                                alt="Profile"
                                                className="w-8 h-8 rounded-full"
                                            />
                                        ) : (
                                            <span className="text-gray-600 text-sm font-medium">
                                                {session.user?.name?.charAt(0) || session.user?.email?.charAt(0) || 'U'}
                                            </span>
                                        )}
                                    </div>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {isProfileOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                                        <div className="px-4 py-2 border-b border-gray-100">
                                            <p className="text-sm font-medium text-gray-900">
                                                {session.user?.name || 'User'}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {currentCity ? `Currently in: ${currentCity}` : 'Add your current city'}
                                            </p>
                                        </div>
                                        <Link
                                            href="/profile"
                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                            onClick={() => setIsProfileOpen(false)}
                                        >
                                            Profile
                                        </Link>
                                        <button
                                            onClick={() => {
                                                setIsProfileOpen(false);
                                                signOut();
                                            }}
                                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                        >
                                            Sign out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
                                >
                                    Sign in
                                </Link>
                                <Link
                                    href="/signup"
                                    className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors"
                                >
                                    Join
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-gray-600 hover:text-gray-900 focus:outline-none"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Menu */}
                {isMenuOpen && (
                    <div className="md:hidden">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200">
                            <Link
                                href="/cities"
                                className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium transition-colors"
                            >
                                Cities
                            </Link>
                            <Link
                                href="/my-cities"
                                className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium transition-colors"
                            >
                                My Cities
                            </Link>
                            <Link
                                href="/drifters"
                                className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium transition-colors"
                            >
                                Drifters
                            </Link>
                            <Link
                                href="/tips"
                                className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium transition-colors"
                            >
                                Tips
                            </Link>
                            <Link
                                href="/add"
                                className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium transition-colors"
                            >
                                Add a tip
                            </Link>
                            <Link
                                href="/log-spot"
                                className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium transition-colors"
                            >
                                Log Spot
                            </Link>
                            <div className="border-t border-gray-200 pt-4 pb-3">
                                {session ? (
                                    <>
                                        <div className="px-3 py-2 text-base font-medium text-gray-600">
                                            {session.user?.name || session.user?.email}
                                        </div>
                                        <button
                                            onClick={() => signOut()}
                                            className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium transition-colors w-full text-left"
                                        >
                                            Sign out
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/login"
                                            className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium transition-colors"
                                        >
                                            Sign in
                                        </Link>
                                        <Link
                                            href="/signup"
                                            className="bg-gray-900 text-white block px-3 py-2 mt-2 rounded-md text-base font-medium hover:bg-gray-800 transition-colors"
                                        >
                                            Join
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}