import React, { useState } from 'react';

// --- Icon Component ---
// A helper component to render SVG icons for the settings page.
const Icon = ({ name, className }) => {
    const icons = {
        user: <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />,
        bell: <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />,
        lock: <><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
        logOut: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" /></>,
        shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    };

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {icons[name]}
        </svg>
    );
};

// --- Toggle Switch Component ---
// A reusable component for notification toggles.
const ToggleSwitch = ({ label, description, isEnabled, onToggle }) => (
    <div className="flex items-center justify-between">
        <div>
            <label className="block text-sm font-medium text-gray-800">{label}</label>
            <p className="text-xs text-gray-500">{description}</p>
        </div>
        <button
            type="button"
            onClick={onToggle}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${isEnabled ? 'bg-purple-600' : 'bg-gray-200'}`}
        >
            <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${isEnabled ? 'translate-x-5' : 'translate-x-0'}`}
            />
        </button>
    </div>
);


// --- Main Settings Page Component ---
export default function Setting() {
    // State for user profile information
    const [profile, setProfile] = useState({
        fullName: 'Aarav Sharma',
        username: 'aarav.sharma',
        email: 'aarav.sharma@example.com',
        bio: 'Explorer of sacred architectures and world cultures. Sharing my journey one temple at a time.',
    });

    // State for notification preferences
    const [notifications, setNotifications] = useState({
        newAlerts: true,
        weeklyDigest: false,
        promotional: true,
    });

    // Handle input changes for the profile section
    const handleProfileChange = (e) => {
        const { name, value } = e.target;
        setProfile(prev => ({ ...prev, [name]: value }));
    };

    // Handle toggle changes for notifications
    const handleNotificationToggle = (key) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            <header className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                        Account Settings
                    </h1>
                </div>
            </header>

            <main className="max-w-7xl mx-auto py-10 sm:px-6 lg:px-8">
                <div className="space-y-10">
                    {/* --- Profile Section --- */}
                    <div className="bg-white rounded-2xl shadow-lg p-8">
                        <div className="flex items-center mb-6">
                            <Icon name="user" className="h-8 w-8 text-purple-600" />
                            <h2 className="ml-3 text-2xl font-bold text-gray-900">Profile Information</h2>
                        </div>
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input type="text" name="fullName" id="fullName" value={profile.fullName} onChange={handleProfileChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500" />
                            </div>
                            <div>
                                <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
                                <input type="text" name="username" id="username" value={profile.username} onChange={handleProfileChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500" />
                            </div>
                            <div className="md:col-span-2">
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                <input type="email" name="email" id="email" value={profile.email} disabled className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-gray-100 cursor-not-allowed" />
                            </div>
                            <div className="md:col-span-2">
                                <label htmlFor="bio" className="block text-sm font-medium text-gray-700">Bio</label>
                                <textarea name="bio" id="bio" rows="3" value={profile.bio} onChange={handleProfileChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"></textarea>
                            </div>
                        </form>
                        <div className="mt-6 text-right">
                             <button className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700">
                                Save Changes
                            </button>
                        </div>
                    </div>

                    {/* --- Notifications Section --- */}
                    <div className="bg-white rounded-2xl shadow-lg p-8">
                        <div className="flex items-center mb-6">
                            <Icon name="bell" className="h-8 w-8 text-purple-600" />
                            <h2 className="ml-3 text-2xl font-bold text-gray-900">Notifications</h2>
                        </div>
                        <div className="space-y-6">
                            <ToggleSwitch
                                label="New Security Alerts"
                                description="Get notified about important security events."
                                isEnabled={notifications.newAlerts}
                                onToggle={() => handleNotificationToggle('newAlerts')}
                            />
                            <ToggleSwitch
                                label="Weekly Digest"
                                description="Receive a summary of temple activities once a week."
                                isEnabled={notifications.weeklyDigest}
                                onToggle={() => handleNotificationToggle('weeklyDigest')}
                            />
                            <ToggleSwitch
                                label="Promotional Updates"
                                description="Get notified about new features and special offers."
                                isEnabled={notifications.promotional}
                                onToggle={() => handleNotificationToggle('promotional')}
                            />
                        </div>
                    </div>

                    {/* --- Security Section --- */}
                    <div className="bg-white rounded-2xl shadow-lg p-8">
                        <div className="flex items-center mb-6">
                            <Icon name="shield" className="h-8 w-8 text-purple-600" />
                            <h2 className="ml-3 text-2xl font-bold text-gray-900">Security</h2>
                        </div>
                        <form className="space-y-4 max-w-lg">
                            <div>
                                <label htmlFor="current-password" className="block text-sm font-medium text-gray-700">Current Password</label>
                                <input type="password" name="current-password" id="current-password" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500" />
                            </div>
                             <div>
                                <label htmlFor="new-password" className="block text-sm font-medium text-gray-700">New Password</label>
                                <input type="password" name="new-password" id="new-password" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500" />
                            </div>
                             <div>
                                <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                                <input type="password" name="confirm-password" id="confirm-password" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500" />
                            </div>
                        </form>
                         <div className="mt-6">
                             <button className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700">
                                Update Password
                            </button>
                        </div>
                    </div>

                    {/* --- Danger Zone --- */}
                     <div className="bg-red-50 border-l-4 border-red-500 rounded-r-lg p-6">
                        <h3 className="text-xl font-bold text-red-800">Danger Zone</h3>
                        <p className="mt-2 text-sm text-red-700">
                           Deleting your account is a permanent action and cannot be undone. All your data, including profile information and activity, will be permanently removed.
                        </p>
                        <div className="mt-5">
                            <button className="px-5 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700">
                                Delete My Account
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

