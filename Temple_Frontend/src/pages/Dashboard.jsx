import React, { useState, useEffect } from 'react';
import api from '../services/apiService';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faBell, faGopuram, faBullseye } from '@fortawesome/free-solid-svg-icons';

// Import Chart Components
import VisitorTrendChart from '../Components/charts/VisitorTrendChart';
import TempleDistributionChart from '../Components/charts/TempleDistributionChart';

// Reusable Metric Card Component
const MetricCard = ({ title, value, icon, change, changeType }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
        <div>
            <p className="text-gray-500 text-sm font-medium">{title}</p>
            <p className="text-3xl font-bold text-gray-800">{value}</p>
            <p className={`text-xs ${changeType === 'positive' ? 'text-green-500' : 'text-red-500'}`}>{change}</p>
        </div>
        <div className="bg-purple-100 text-purple-600 p-4 rounded-full">
            <FontAwesomeIcon icon={icon} size="2x" />
        </div>
    </div>
);

const Dashboard = () => {
    const [stats, setStats] = useState({ totalVisitors: 0, activeAlerts: 0, managedTemples: 0 });
    // eslint-disable-next-line no-unused-vars
    const [recentAlerts, setRecentAlerts] = useState([]);
    const [temples, setTemples] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [templesData, alertsData] = await Promise.all([
                    api.getTemples(),
                    api.getAlerts()
                ]);
                
                setTemples(templesData);

                // Process stats
                const totalVisitors = templesData.reduce((sum, t) => sum + (t.currentVisitors || 0), 0);
                const activeAlerts = alertsData.filter(a => a.status === 'active').length;
                setStats({ totalVisitors, activeAlerts, managedTemples: templesData.length });

                // Process recent alerts
                setRecentAlerts(alertsData.filter(a => a.status === 'active').slice(0, 5));
            } catch (error) {
                console.error("Failed to load dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <div className="p-8">Loading Dashboard...</div>;

    return (

        
        <div className="p-8 space-y-8">
       
            
            {/* Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <MetricCard title="Total Visitors Today" value={stats.totalVisitors.toLocaleString()} icon={faUsers} change="+5% vs yesterday" changeType="positive" />
                <MetricCard title="Active Alerts" value={stats.activeAlerts} icon={faBell} change="-2 from last hour" changeType="positive" />
                <MetricCard title="Managed Temples" value={stats.managedTemples} icon={faGopuram} change="Stable" changeType="positive" />
                <MetricCard title="Prediction Accuracy" value="94.2%" icon={faBullseye} change="+1.2% this week" changeType="positive" />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 bg-white p-6 rounded-lg shadow-md">
                    <h3 className="font-bold text-lg mb-4">Visitor Trends (Weekly)</h3>
                    <div className="h-80"><VisitorTrendChart /></div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="font-bold text-lg mb-4">Live Visitor Distribution</h3>
                    <div className="h-80"><TempleDistributionChart templeData={temples} /></div>
                </div>
            </div>

            {/* You can add the recent alerts section here */}
        </div>
    );
};

export default Dashboard;