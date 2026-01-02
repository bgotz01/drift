'use client';

import { useState, useEffect, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import CityAutocomplete from '../../components/CityAutocomplete';
import CountryAutocomplete from '../../components/CountryAutocomplete';

interface ProfileData {
    name: string;
    username: string;
    currentCity: string;
    bio: string;
    firstSoloTrip: string;
    longestStayPlace: string;
    wantToVisit: string;
    instagramHandle: string;
    instagramPublic: boolean;
    twitterHandle: string;
    twitterPublic: boolean;
    youtubeHandle: string;
    youtubePublic: boolean;
    websiteUrl: string;
    websitePublic: boolean;
}

type SaveStatus = 'idle' | 'saving' | 'success' | 'error';

export default function ProfilePage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    const [isLoading, setIsLoading] = useState(false);
    const [hasLoadedOnce, setHasLoadedOnce] = useState(false);

    const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
    const [errorMessage, setErrorMessage] = useState<string>('');
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const [formData, setFormData] = useState<ProfileData>({
        name: '',
        username: '',
        currentCity: '',
        bio: '',
        firstSoloTrip: '',
        longestStayPlace: '',
        wantToVisit: '',
        instagramHandle: '',
        instagramPublic: false,
        twitterHandle: '',
        twitterPublic: false,
        youtubeHandle: '',
        youtubePublic: false,
        websiteUrl: '',
        websitePublic: false,
    });

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login');
        } else if (status === 'authenticated') {
            fetchProfile();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [status, router]);

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const fetchProfile = async () => {
        console.log('fetchProfile called');

        // Only show the full-screen loader on the initial load
        if (!hasLoadedOnce) setIsLoading(true);

        try {
            const response = await fetch('/api/user/profile');
            if (response.ok) {
                const data = await response.json();
                console.log('Profile data fetched:', data);

                setFormData({
                    name: data.name || '',
                    username: data.username || '',
                    currentCity: data.currentCity || '',
                    bio: data.bio || '',
                    firstSoloTrip: data.firstSoloTrip || '',
                    longestStayPlace: data.longestStayPlace || '',
                    wantToVisit: data.wantToVisit || '',
                    instagramHandle: data.instagramHandle || '',
                    instagramPublic: !!data.instagramPublic,
                    twitterHandle: data.twitterHandle || '',
                    twitterPublic: !!data.twitterPublic,
                    youtubeHandle: data.youtubeHandle || '',
                    youtubePublic: !!data.youtubePublic,
                    websiteUrl: data.websiteUrl || '',
                    websitePublic: !!data.websitePublic,
                });
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
        } finally {
            setHasLoadedOnce(true);
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        console.log('Form submit handler called!');
        e.preventDefault();

        // Clear any existing timeout
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        setSaveStatus('saving');
        setErrorMessage('');

        console.log('Submitting profile data:', formData);

        try {
            const response = await fetch('/api/user/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            console.log('Response status:', response.status);

            // Some handlers return 204 No Content. Avoid throwing on response.json()
            let result: any = null;
            try {
                result = await response.json();
            } catch {
                result = null;
            }

            console.log('Response data:', result);

            if (response.ok) {
                console.log('Setting success status');
                setSaveStatus('success');

                // Clear success message after 4 seconds
                timeoutRef.current = setTimeout(() => {
                    console.log('Clearing success status after timeout');
                    setSaveStatus('idle');
                    timeoutRef.current = null;
                }, 4000);
            } else {
                console.log('Setting error status:', result?.error);
                setSaveStatus('error');
                setErrorMessage(result?.error || 'Failed to update profile');

                timeoutRef.current = setTimeout(() => {
                    setSaveStatus('idle');
                    setErrorMessage('');
                    timeoutRef.current = null;
                }, 6000);
            }
        } catch (error) {
            console.error('Error updating profile:', error);
            setSaveStatus('error');
            setErrorMessage('An error occurred while saving');

            timeoutRef.current = setTimeout(() => {
                setSaveStatus('idle');
                setErrorMessage('');
                timeoutRef.current = null;
            }, 6000);
        }
    };

    // Only full-screen load on first load; don't blank the UI during background refetches
    if (status === 'loading' || (!hasLoadedOnce && isLoading)) {
        return (
            <main className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
                    <p className="mt-2 text-gray-600">Loading...</p>
                </div>
            </main>
        );
    }

    if (status === 'unauthenticated') {
        return null;
    }

    return (
        <main className="min-h-screen bg-gray-50">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="mb-8">
                    <h1 className="text-3xl font-light text-gray-900 mb-2">Profile</h1>
                    <p className="text-gray-600">Manage your DRIFT profile and privacy settings</p>
                </div>

                <div className="bg-white rounded-lg border border-gray-200">
                    {/* Success/Error Message */}
                    <form className="p-8 space-y-8">
                        {/* Basic Info */}
                        <div>
                            <h2 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h2>

                            {/* Username - Full width, most prominent */}
                            <div className="mb-4">
                                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    id="username"
                                    value={formData.username}
                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                                />
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                        Display Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="currentCity" className="block text-sm font-medium text-gray-700 mb-2">
                                        Current City
                                    </label>
                                    <CityAutocomplete
                                        value={formData.currentCity}
                                        onChange={(value) => setFormData({ ...formData, currentCity: value })}
                                        placeholder="Start typing a city name..."
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                                    />
                                </div>
                            </div>

                            <div className="mt-4">
                                <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
                                    Bio
                                </label>
                                <textarea
                                    id="bio"
                                    rows={3}
                                    value={formData.bio}
                                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                    placeholder="Tell other travelers about yourself..."
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500 resize-none"
                                />
                            </div>
                        </div>

                        {/* Travel Info */}
                        <div>
                            <h2 className="text-lg font-medium text-gray-900 mb-4">Travel Background</h2>
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="firstSoloTrip" className="block text-sm font-medium text-gray-700 mb-2">
                                        First solo trip
                                    </label>
                                    <CountryAutocomplete
                                        value={formData.firstSoloTrip}
                                        onChange={(value) => setFormData({ ...formData, firstSoloTrip: value })}
                                        placeholder="Thailand, Indonesia, etc."
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="longestStayPlace" className="block text-sm font-medium text-gray-700 mb-2">
                                        Longest stay
                                    </label>
                                    <CountryAutocomplete
                                        value={formData.longestStayPlace}
                                        onChange={(value) => setFormData({ ...formData, longestStayPlace: value })}
                                        placeholder="Mexico, Indonesia, etc."
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="wantToVisit" className="block text-sm font-medium text-gray-700 mb-2">
                                        Want to visit
                                    </label>
                                    <CountryAutocomplete
                                        value={formData.wantToVisit}
                                        onChange={(value) => setFormData({ ...formData, wantToVisit: value })}
                                        placeholder="South America, Japan, etc."
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div>
                            <h2 className="text-lg font-medium text-gray-900 mb-4">Social Media</h2>
                            <div className="space-y-4">
                                {/* Instagram */}
                                <div className="flex items-center space-x-4">
                                    <div className="flex-1">
                                        <input
                                            type="text"
                                            placeholder="Instagram handle"
                                            value={formData.instagramHandle}
                                            onChange={(e) => setFormData({ ...formData, instagramHandle: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                                        />
                                    </div>
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={formData.instagramPublic}
                                            onChange={(e) => setFormData({ ...formData, instagramPublic: e.target.checked })}
                                            className="mr-2"
                                        />
                                        <span className="text-sm text-gray-600">Public</span>
                                    </label>
                                </div>

                                {/* Twitter */}
                                <div className="flex items-center space-x-4">
                                    <div className="flex-1">
                                        <input
                                            type="text"
                                            placeholder="Twitter handle"
                                            value={formData.twitterHandle}
                                            onChange={(e) => setFormData({ ...formData, twitterHandle: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                                        />
                                    </div>
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={formData.twitterPublic}
                                            onChange={(e) => setFormData({ ...formData, twitterPublic: e.target.checked })}
                                            className="mr-2"
                                        />
                                        <span className="text-sm text-gray-600">Public</span>
                                    </label>
                                </div>

                                {/* YouTube */}
                                <div className="flex items-center space-x-4">
                                    <div className="flex-1">
                                        <input
                                            type="text"
                                            placeholder="YouTube channel"
                                            value={formData.youtubeHandle}
                                            onChange={(e) => setFormData({ ...formData, youtubeHandle: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                                        />
                                    </div>
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={formData.youtubePublic}
                                            onChange={(e) => setFormData({ ...formData, youtubePublic: e.target.checked })}
                                            className="mr-2"
                                        />
                                        <span className="text-sm text-gray-600">Public</span>
                                    </label>
                                </div>

                                {/* Website */}
                                <div className="flex items-center space-x-4">
                                    <div className="flex-1">
                                        <input
                                            type="url"
                                            placeholder="Website URL"
                                            value={formData.websiteUrl}
                                            onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                                        />
                                    </div>
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={formData.websitePublic}
                                            onChange={(e) => setFormData({ ...formData, websitePublic: e.target.checked })}
                                            className="mr-2"
                                        />
                                        <span className="text-sm text-gray-600">Public</span>
                                    </label>
                                </div>
                            </div>

                            <p className="text-xs text-gray-500 mt-2">Only public social media will be visible to other users</p>
                        </div>

                        {/* Submit */}
                        <div className="pt-4">
                            <div className="flex items-center gap-4">
                                <button
                                    type="button"
                                    disabled={saveStatus === 'saving'}
                                    onClick={async () => {
                                        console.log('Direct button click - starting save');
                                        setSaveStatus('saving');
                                        setErrorMessage('');

                                        try {
                                            const response = await fetch('/api/user/profile', {
                                                method: 'PUT',
                                                headers: {
                                                    'Content-Type': 'application/json',
                                                },
                                                body: JSON.stringify(formData),
                                            });

                                            const result = await response.json();
                                            console.log('Response:', response.status, result);

                                            if (response.ok) {
                                                console.log('Setting success status');
                                                setSaveStatus('success');
                                                setTimeout(() => {
                                                    setSaveStatus('idle');
                                                }, 3000);
                                            } else {
                                                setSaveStatus('error');
                                                setErrorMessage(result.error || 'Failed to update profile');
                                                setTimeout(() => {
                                                    setSaveStatus('idle');
                                                    setErrorMessage('');
                                                }, 5000);
                                            }
                                        } catch (error) {
                                            console.error('Error:', error);
                                            setSaveStatus('error');
                                            setErrorMessage('An error occurred while saving');
                                            setTimeout(() => {
                                                setSaveStatus('idle');
                                                setErrorMessage('');
                                            }, 5000);
                                        }
                                    }}
                                    className="bg-gray-900 text-white py-3 px-6 rounded-md font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {saveStatus === 'saving' ? 'Saving...' : 'Save Changes'}
                                </button>

                                {/* Success/Error Messages next to button */}
                                {saveStatus === 'success' && (
                                    <div className="flex items-center text-green-600">
                                        <svg className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span className="text-sm font-medium">Profile saved!</span>
                                    </div>
                                )}

                                {saveStatus === 'error' && (
                                    <div className="flex items-center text-red-600">
                                        <svg className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                        </svg>
                                        <span className="text-sm font-medium">{errorMessage}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
}
