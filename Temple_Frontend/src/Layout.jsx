import React, { useState } from 'react';
// 👇 Import both Link and Outlet
import { Link, Outlet } from 'react-router-dom';

// (Icon components can remain the same)
const HamburgerIcon = () => ( <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg> );
const UserIcon = () => ( <div className="flex items-center space-x-2"><span className="bg-pink-500 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold">A</span><div><p className="font-semibold text-sm">Admin User</p><p className="text-xs text-gray-500">Administrator</p></div></div> );


const Layout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <aside 
                className={`bg-white fixed top-0 left-0 z-40 w-72 h-screen transition-transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
            >
                <div className="p-4">
                    <h2 className="text-xl font-bold">YatraZEN</h2>
                    <nav className="mt-8">
                       
                        <Link to="/overview" className="block py-2 px-4 text-gray-700 rounded hover:bg-gray-200"></Link>
                        <Link to="/" className="block py-2 px-4 text-gray-700 rounded hover:bg-gray-200">Dashboard</Link>
                        <Link to="/temples" className="block py-2 px-4 text-gray-700 rounded hover:bg-gray-200">Temples</Link>
                        
                        <Link to="/alerts" className="block py-2 px-4 text-gray-700 rounded hover:bg-gray-200">Alerts</Link>
                        <Link to="/monitoring" className="block py-2 px-4 text-gray-700 rounded hover:bg-gray-200">Live Monitoring</Link>
                       
                        <Link to="/prediction" className="block py-2 px-4 text-gray-700 rounded hover:bg-gray-200">Predection</Link>
                        <Link to="/setting" className="block py-2 px-4 text-gray-700 rounded hover:bg-gray-200">Setting</Link>
                         <Link to="/support" className="block py-2 px-4 text-gray-700 rounded hover:bg-gray-200">Support</Link>
                    </nav>
                </div>
            </aside>

            <main className="lg:ml-72">
                <div className="p-4">
                    <header className="flex justify-between items-center mb-8">
                        <button onClick={toggleSidebar} className="text-gray-500 hover:text-gray-700 lg:hidden">
                            <HamburgerIcon />
                        </button>
                        <div className="flex-1"></div> 
                        <UserIcon />
                    </header>
                        
                        
                        <Outlet />
                        
                </div>
            </main>
        </div>
    );
};

export default Layout;