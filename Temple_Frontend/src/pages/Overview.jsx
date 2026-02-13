import React, { useState, useEffect } from 'react';
import api from '../services/apiService';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './Overview.css'; // New CSS file for this page

// Sample data for the overview chart
const historicalData = [
  { name: 'Mon', visitors: 22000 },
  { name: 'Tue', visitors: 25000 },
  { name: 'Wed', visitors: 21000 },
  { name: 'Thu', visitors: 32000 },
  { name: 'Fri', visitors: 45000 },
  { name: 'Sat', visitors: 68000 },
  { name: 'Sun', visitors: 75000 },
];

const Overview = () => {
    const [summaryData, setSummaryData] = useState({
        totalVisitors: 0,
        averageOccupancy: 0,
        highRiskTemples: 0,
        activeAlerts: 4, // Assuming a static value for now
    });
    const [highTrafficTemples, setHighTrafficTemples] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOverviewData = async () => {
            try {
                const liveData = await api.getRealtimeData();
                let totalVisitors = 0;
                let totalCapacity = 0;
                let highRiskCount = 0;

                liveData.forEach(temple => {
                    totalVisitors += temple.currentCount;
                    totalCapacity += temple.capacity;
                    const occupancy = (temple.currentCount / temple.capacity) * 100;
                    if (occupancy >= 80) {
                        highRiskCount++;
                    }
                });

                setSummaryData(prev => ({
                    ...prev,
                    totalVisitors,
                    averageOccupancy: totalCapacity > 0 ? Math.round((totalVisitors / totalCapacity) * 100) : 0,
                    highRiskTemples: highRiskCount
                }));
                
                // Get top 3 temples by current count
                const sortedTemples = [...liveData].sort((a, b) => b.currentCount - a.currentCount);
                setHighTrafficTemples(sortedTemples.slice(0, 3));

            } catch (error) {
                console.error("Failed to fetch overview data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOverviewData();
    }, []);

    if (loading) {
        return <div className="p-8 text-center">Loading Overview...</div>;
    }

    return (
        <div className="overview-container">
            <h1 className="overview-header">Dashboard Overview</h1>
            
            {/* Summary Cards */}
            <div className="summary-cards-grid">
                <div className="summary-card">
                    <h2 className="summary-card-title">Total Live Visitors</h2>
                    <p className="summary-card-value">{summaryData.totalVisitors.toLocaleString()}</p>
                </div>
                <div className="summary-card">
                    <h2 className="summary-card-title">Average Occupancy</h2>
                    <p className="summary-card-value">{summaryData.averageOccupancy}%</p>
                </div>
                <div className="summary-card">
                    <h2 className="summary-card-title">High Risk Temples</h2>
                    <p className="summary-card-value">{summaryData.highRiskTemples}</p>
                </div>
                <div className="summary-card">
                    <h2 className="summary-card-title">Active Alerts</h2>
                    <p className="summary-card-value">{summaryData.activeAlerts}</p>
                </div>
            </div>

            <div className="overview-grid">
                {/* Weekly Visitor Chart */}
                <div className="overview-chart-container">
                    <h2 className="section-title">Weekly Visitor Trend</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={historicalData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="visitors" stroke="#4299e1" strokeWidth={3} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* High Traffic Temples List */}
                <div className="high-traffic-container">
                    <h2 className="section-title">Busiest Temples Now</h2>
                    <ul className="temple-list">
                        {highTrafficTemples.map(temple => (
                            <li key={temple.templeId} className="temple-list-item">
                                <span>{temple.templeName}</span>
                                <span className="temple-list-count">{temple.currentCount.toLocaleString()} Visitors</span>
                            </li>
                        ))}
                    </ul>
                    <Link to="/live-monitoring" className="view-all-link">
                        View Live Monitoring →
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Overview;
