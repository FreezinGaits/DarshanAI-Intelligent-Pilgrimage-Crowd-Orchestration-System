/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

// Moved NavItem outside and removed icon-related props
const NavItem = ({ to, children, badgeCount, onClick }) => {
    const navLinkClasses = ({ isActive }) =>
        `flex items-center gap-4 px-6 py-3 text-gray-700 transition-colors border-l-4 ${
            isActive
                ? 'bg-purple-50 border-purple-600 text-purple-600 font-semibold'
                : 'border-transparent hover:bg-gray-100'
        }`;

    return (
        <li>
            <NavLink to={to} className={navLinkClasses} onClick={onClick}>
                <span>{children}</span>
                {badgeCount > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                        {badgeCount}
                    </span>
                )}
            </NavLink>
        </li>
    );
};

const Sidebar = ({ isOpen, setIsOpen }) => {
    const [user, setUser] = useState({ name: 'Admin User', role: 'Administrator' });
    const [alertCount, setAlertCount] = useState(3);

    useEffect(() => {
        const storedUserData = JSON.parse(localStorage.getItem('userData'));
        if (storedUserData?.name) {
            setUser(storedUserData);
        }
    }, []);

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            console.log("Logging out...");
        }
    };
    
    const handleLinkClick = () => {
        if (window.innerWidth < 1024) {
            setIsOpen(false);
        }
    };

    const sidebarClass = `fixed top-0 left-0 h-full w-72 bg-white shadow-lg z-40 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
    }`;

    return (
        <aside className={sidebarClass}>
            <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b">
                    <div className="flex items-center gap-2.5 text-xl font-bold text-purple-700">
                        {/* Icon removed from logo */}
                        <span>YatraZEN</span>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="lg:hidden text-gray-500 hover:text-gray-800 text-2xl">
                        X
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-4">
                    <ul className="space-y-1">
                        <NavItem to="/dashboard" onClick={handleLinkClick}>Dashboard</NavItem>
                        <NavItem to="/temples" onClick={handleLinkClick}>Temples</NavItem>
                        <NavItem to="/predictions" onClick={handleLinkClick}>Predictions</NavItem>
                        <NavItem to="/live-monitoring" onClick={handleLinkClick}>Live Monitoring</NavItem>
                        <NavItem to="/alerts" badgeCount={alertCount} onClick={handleLinkClick}>Alerts</NavItem>
                        <NavItem to="/staff" onClick={handleLinkClick}>Staff</NavItem>
                        
                        <li className="px-6 pt-4 pb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">System</li>
                        
                        <NavItem to="/settings" onClick={handleLinkClick}>Settings</NavItem>
                        <NavItem to="/help" onClick={handleLinkClick}>Help & Support</NavItem>
                    </ul>
                </nav>

                {/* Footer */}
                <div className="p-4 border-t">
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-purple-600 text-white">
                                {/* User icon removed */}
                            </div>
                            <div>
                                <p className="font-semibold text-sm text-gray-800">{user.name}</p>
                                <p className="text-xs text-gray-500">{user.role}</p>
                            </div>
                        </div>
                        <button onClick={handleLogout} className="text-gray-500 hover:bg-gray-100 p-2 rounded-md transition-colors font-semibold">
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;