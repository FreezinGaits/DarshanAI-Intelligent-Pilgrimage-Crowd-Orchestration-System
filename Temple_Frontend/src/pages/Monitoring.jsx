import React, { useState, useEffect, useCallback } from 'react';
import api from '../services/apiService';
import './Monitoring.css'; // Import the new CSS file


// Reusable Card for each temple's live status
const LiveStatusCard = ({ data }) => {
    const occupancy = Math.round((data.currentCount / data.capacity) * 100);

    const getRiskClass = () => {
        if (occupancy >= 80) return 'high';
        if (occupancy >= 60) return 'medium';
        return 'low';
    };

    const getTrendIcon = () => {
        switch (data.trend) {
            case 'increasing': return '▲';
            case 'decreasing': return '▼';
            default: return '▬';
        }
    };

    const riskClass = getRiskClass();

    return (
        <div className={`bg-white p-6 rounded-lg shadow-md border-l-4 risk-${riskClass}`}>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-800">{data.templeName}</h3>
                <div className="flex items-center gap-2 text-green-600 font-semibold">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                    Live
                </div>
            </div>

            {/* Occupancy Meter */}
            <div className="mb-4">
                <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-600">Occupancy</span>
                    <span className={`text-sm font-bold risk-text-${riskClass}`}>{occupancy}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className={`h-2.5 rounded-full risk-bg-${riskClass}`} style={{ width: `${occupancy}%` }}></div>
                </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 text-center mb-4">
                <div>
                    <p className="text-gray-500 text-sm">Current Count</p>
                    <p className="text-2xl font-bold">{data.currentCount.toLocaleString()}</p>
                </div>
                <div>
                    <p className="text-gray-500 text-sm">Capacity</p>
                    <p className="text-2xl font-bold">{data.capacity.toLocaleString()}</p>
                </div>
                <div>
                    <p className="text-gray-500 text-sm">Trend</p>
                    <p className={`text-2xl font-bold trend-${data.trend || 'stable'}`}>
                        {getTrendIcon()} {data.trend ? data.trend.charAt(0).toUpperCase() + data.trend.slice(1) : 'Stable'}
                    </p>
                </div>
            </div>
        </div>
    );
};


const Monitoring = () => {
    const [liveData, setLiveData] = useState([]);
    const [temples, setTemples] = useState([]);
    const [loading, setLoading] = useState(true);
    const [lastUpdated, setLastUpdated] = useState('');

    const fetchData = useCallback(async () => {
        try {
            const [realtimeData, templesData] = await Promise.all([
                api.getRealtimeData(),
                api.getTemples() // Needed for the form dropdown
            ]);
            setLiveData(realtimeData);
            setTemples(templesData);
            setLastUpdated(new Date().toLocaleTimeString('en-IN'));
        } catch (error) {
            console.error("Failed to fetch live data:", error);
            // In a real app, you might set an error state here
        } finally {
            setLoading(false);
        }
    }, []);

    // Effect for initial fetch and setting up the auto-refresh interval
    useEffect(() => {
        fetchData(); // Fetch immediately on component mount
        const intervalId = setInterval(fetchData, 30000); // Refresh every 30 seconds

        // Cleanup function to clear the interval when the component unmounts
        return () => clearInterval(intervalId);
    }, [fetchData]);

    const handleManualCountSubmit = async (event) => {
        event.preventDefault();
        // Logic to handle manual count submission would go here
        console.log("Submitting manual count...");
        alert("Manual count submitted!");
        event.target.reset();
        fetchData(); // Refresh data immediately after submission
    };

    if (loading) {
        return <div className="p-8 text-center">Loading Live Data...</div>;
    }

    return (
        <div className="p-8 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Live Monitoring</h1>
                    <p className="text-gray-500">Last updated: {lastUpdated}</p>
                </div>
                <button onClick={fetchData} className="btn btn-secondary">Refresh Now</button>
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Live Status Grid */}
                <div className="xl:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {liveData.map(item => (
                        <LiveStatusCard key={item.templeId} data={item} />
                    ))}
                </div>

                {/* Manual Headcount Form */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold mb-4">Submit Manual Headcount</h3>
                    <form onSubmit={handleManualCountSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="countTemple" className="block text-sm font-medium text-gray-700">Temple</label>
                            <select id="countTemple" name="templeId" required className="mt-1 block w-full input">
                                <option value="">Select temple...</option>
                                {temples.map(temple => (
                                    <option key={temple.id} value={temple.id}>{temple.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="headCount" className="block text-sm font-medium text-gray-700">Head Count</label>
                            <input type="number" id="headCount" name="currentCount" required className="mt-1 block w-full input" />
                        </div>
                         <div>
                            <label htmlFor="countedBy" className="block text-sm font-medium text-gray-700">Counted By</label>
                            <input type="text" id="countedBy" name="countedBy" required className="mt-1 block w-full input" />
                        </div>
                        <button type="submit" className="btn btn-primary w-full">Submit Count</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Monitoring;

