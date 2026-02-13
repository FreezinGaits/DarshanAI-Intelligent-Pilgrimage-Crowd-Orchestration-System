import React, { useState, useEffect, useRef } from 'react';
import './Header.css'; 


const Header = ({ setSidebarOpen }) => {
    const [user, setUser] = useState({ name: 'Admin User', role: 'Administrator' });
    const [isDropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    
    // Fetch user data from localStorage
    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        if (userData.name) setUser(userData);
    }, []);

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            localStorage.clear();
            window.location.href = '/login';
        }
    };

    return (
        <header className="bg-white shadow-md sticky top-0 z-30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Left side: Hamburger and Logo */}
                    <div className="flex items-center">
                        <button onClick={() => setSidebarOpen(true)} className="text-gray-500 lg:hidden mr-4">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                        </button>
                        <div className="flex-shrink-0 flex items-center gap-2 text-xl font-bold text-purple-700">
                            <span>YatraZEN</span>
                        </div>
                    </div>
                    
                   
                    <div className="relative" ref={dropdownRef}>
                        <button onClick={() => setDropdownOpen(!isDropdownOpen)} className="flex items-center gap-3 p-2 rounded-lg hover:bg-purple-50 transition-colors">
                            <div className="text-right hidden sm:block">
                                <span className="font-semibold text-sm text-gray-800">{user.name}</span>
                                <span className="block text-xs text-gray-500">{user.role}</span>
                            </div>
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-purple-600 text-white font-bold">
                                {user.name.charAt(0)}
                            </div>
                        </button>

                        {isDropdownOpen && (
                            <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-xl py-2 z-50">
                                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Profile</a>
                                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Settings</a>
                                <div className="border-t border-gray-200 my-1"></div>
                                <button onClick={handleLogout} className="w-full text-left block px-4 py-2 text-gray-700 hover:bg-gray-100">
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;