import React, { useState, useMemo } from 'react';

// Helper for icons - Lucide-react is a great library for this
const Icon = ({ name, className }) => {
    const icons = {
        temple: <path d="m2 11 8-9 8 9" />,
        logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" /></>,
        plus: <><line x1="12" x2="12" y1="5" y2="19" /><line x1="5" x2="19" y1="12" y2="12" /></>,
        checkDouble: <><path d="m18 6 -6 6-3-3" /><path d="m22 6-6 6" /><path d="M12 12 8 16" /><path d="m6 18 6-6" /></>,
        x: <><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></>,
        triangleAlert: <><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" x2="12" y1="9" y2="13" /><line x1="12" x2="12.01" y1="17" y2="17" /></>,
        circleAlert: <><circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" /></>,
        info: <><circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="16" y2="12" /><line x1="12" x2="12.01" y1="8" y2="8" /></>,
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

// Mock Data
const initialAlerts = [
    { id: 1, temple: 'Golden Temple', type: 'crowd_alert', severity: 'high', message: 'Unexpectedly high crowd density detected near Gate 3.', timestamp: '2025-09-27T22:30:00Z', status: 'active' },
    { id: 2, temple: 'Angkor Wat', type: 'safety_alert', severity: 'medium', message: 'A visitor has reported a slip and fall incident near the central causeway.', timestamp: '2025-09-27T22:15:00Z', status: 'active' },
    { id: 3, temple: 'Kinkaku-ji', type: 'system_alert', severity: 'low', message: 'Camera #12 is offline for maintenance.', timestamp: '2025-09-27T21:50:00Z', status: 'resolved' },
    { id: 4, temple: 'Meenakshi Temple', type: 'prediction_alert', severity: 'medium', message: 'Predicted crowd surge in 30 minutes for evening prayer.', timestamp: '2025-09-27T21:45:00Z', status: 'active' },
    { id: 5, temple: 'Golden Temple', type: 'safety_alert', severity: 'high', message: 'Unattended baggage reported near the main entrance.', timestamp: '2025-09-27T21:30:00Z', status: 'resolved' },
];

const templesData = [
    "Golden Temple", "Angkor Wat", "Kinkaku-ji", "Paro Taktsang", "Wat Rong Khun", "Borobudur", "Tanah Lot", "Meenakshi Temple", "Bagan Temples", "Prambanan"
];

const severityConfig = {
    high: { icon: 'triangleAlert', color: 'text-red-800', bg: 'bg-red-100' },
    medium: { icon: 'circleAlert', color: 'text-yellow-800', bg: 'bg-yellow-100' },
    low: { icon: 'info', color: 'text-blue-800', bg: 'bg-blue-100' }
};

const typeLabels = {
    crowd_alert: 'Crowd Alert',
    prediction_alert: 'Prediction Alert',
    system_alert: 'System Alert',
    safety_alert: 'Safety Alert'
};

export default function Alerts() {
    const [alerts, setAlerts] = useState(initialAlerts);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filters, setFilters] = useState({ status: 'all', severity: 'all', type: 'all' });
    const [newAlert, setNewAlert] = useState({ temple: '', type: '', severity: '', message: '' });

    const handleFilterChange = (e) => {
        const { id, value } = e.target;
        setFilters(prev => ({ ...prev, [id]: value }));
    };

    const filteredAlerts = useMemo(() => {
        return alerts.filter(alert =>
            (filters.status === 'all' || alert.status === filters.status) &&
            (filters.severity === 'all' || alert.severity === filters.severity) &&
            (filters.type === 'all' || alert.type === filters.type)
        ).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }, [alerts, filters]);

    const stats = useMemo(() => {
        const now = new Date();
        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        return {
            high: alerts.filter(a => a.severity === 'high' && a.status === 'active').length,
            active: alerts.filter(a => a.status === 'active').length,
            resolvedToday: alerts.filter(a => a.status === 'resolved' && new Date(a.timestamp).getTime() >= todayStart).length
        }
    }, [alerts]);

    const handleCreateAlert = (e) => {
        e.preventDefault();
        if (!newAlert.temple || !newAlert.type || !newAlert.severity || !newAlert.message) return;
        const alertToAdd = {
            id: alerts.length + 1,
            ...newAlert,
            timestamp: new Date().toISOString(),
            status: 'active'
        };
        setAlerts([alertToAdd, ...alerts]);
        closeCreateAlertModal();
    };

    const markAllAsRead = () => {
        setAlerts(alerts.map(a => a.status === 'active' ? { ...a, status: 'resolved' } : a));
    };

    const closeCreateAlertModal = () => {
        setIsModalOpen(false);
        setNewAlert({ temple: '', type: '', severity: '', message: '' });
    };

    const formatTimeAgo = (timestamp) => {
        const seconds = Math.floor((new Date() - new Date(timestamp)) / 1000);
        let interval = seconds / 31536000; // Corrected seconds in a year
        if (interval > 1) return Math.floor(interval) + " years ago";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + " months ago";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + " days ago";
        interval = seconds / 3600; // Corrected seconds in an hour
        if (interval > 1) return Math.floor(interval) + " hours ago";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + " minutes ago";
        return Math.floor(seconds) + " seconds ago";
    };

    return (
        <>
            <style>{`
                /* Custom Scrollbar Styles */
                ::-webkit-scrollbar {
                    width: 8px;
                    height: 8px;
                }
                ::-webkit-scrollbar-track {
                    background-color: #f1f5f9; /* slate-100 */
                }
                ::-webkit-scrollbar-thumb {
                    background-color: #94a3b8; /* slate-400 */
                    border-radius: 10px;
                    border: 2px solid #f1f5f9;
                }
                ::-webkit-scrollbar-thumb:hover {
                    background-color: #64748b; /* slate-500 */
                }
            `}</style>
            <div className="bg-gray-100 min-h-screen font-sans text-gray-800">
                {/* Main Content */}
                <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                    <div className="page-header flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-4 sm:mb-0">Alerts Management</h1>
                        <div className="flex gap-3">
                            <button onClick={markAllAsRead} className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors">
                                <Icon name="checkDouble" className="w-4 h-4" /> Mark All as Read
                            </button>
                            <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-purple-600 rounded-lg shadow-sm hover:bg-purple-700 transition-colors">
                                <Icon name="plus" className="w-4 h-4" /> Create Alert
                            </button>
                        </div>
                    </div>

                    {/* Stat Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-xl shadow-lg flex items-center gap-4">
                            <div className="p-3 bg-red-100 rounded-full"><Icon name="triangleAlert" className="w-6 h-6 text-red-800" /></div>
                            <div>
                                <h3 className="text-gray-600 font-medium">High Priority Alerts</h3>
                                <p className="text-3xl font-bold text-gray-900">{stats.high}</p>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-lg flex items-center gap-4">
                            <div className="p-3 bg-yellow-100 rounded-full"><Icon name="circleAlert" className="w-6 h-6 text-yellow-800" /></div>
                            <div>
                                <h3 className="text-gray-600 font-medium">Active Alerts</h3>
                                <p className="text-3xl font-bold text-gray-900">{stats.active}</p>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-lg flex items-center gap-4">
                            <div className="p-3 bg-green-100 rounded-full"><Icon name="info" className="w-6 h-6 text-green-800" /></div>
                            <div>
                                <h3 className="text-gray-600 font-medium">Resolved Today</h3>
                                <p className="text-3xl font-bold text-gray-900">{stats.resolvedToday}</p>
                            </div>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="bg-white p-4 rounded-xl shadow-lg mb-8 flex flex-col sm:flex-row gap-4">
                        {[{ id: 'status', label: 'Status', options: ['all', 'active', 'resolved'] }, { id: 'severity', label: 'Severity', options: ['all', 'high', 'medium', 'low'] }, { id: 'type', label: 'Type', options: ['all', 'crowd_alert', 'prediction_alert', 'system_alert', 'safety_alert'] }].map(filter => (
                            <div key={filter.id} className="flex-1">
                                <label htmlFor={filter.id} className="block text-sm font-medium text-gray-700 mb-1">{filter.label}</label>
                                <select id={filter.id} value={filters[filter.id]} onChange={handleFilterChange} className="w-full bg-gray-50 border-gray-300 rounded-lg shadow-sm focus:ring-purple-500 focus:border-purple-500">
                                    {filter.options.map(opt => <option key={opt} value={opt}>{opt.charAt(0).toUpperCase() + opt.slice(1).replace('_', ' ')}</option>)}
                                </select>
                            </div>
                        ))}
                    </div>

                    {/* Alerts List */}
                    <div className="space-y-4">
                        {filteredAlerts.map(alert => (
                            <div key={alert.id} className={`bg-white p-5 rounded-xl shadow-lg ring-1 ring-gray-200 flex flex-col sm:flex-row items-start gap-4 ${alert.status === 'resolved' ? 'opacity-60' : ''}`}>
                                <div className={`p-2 rounded-full ${severityConfig[alert.severity].bg}`}>
                                    <Icon name={severityConfig[alert.severity].icon} className={`w-6 h-6 ${severityConfig[alert.severity].color}`} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-col sm:flex-row justify-between items-start">
                                        <div className="mb-2 sm:mb-0">
                                            <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full mr-2 ${severityConfig[alert.severity].bg} ${severityConfig[alert.severity].color}`}>{alert.severity.toUpperCase()}</span>
                                            <span className="font-bold text-gray-400">{alert.temple}</span>
                                        </div>
                                        <div className="text-sm text-gray-500">{formatTimeAgo(alert.timestamp)}</div>
                                    </div>
                                    <p className="my-2 text-gray-700">{alert.message}</p>
                                    <div className="text-xs text-gray-500">
                                        <span>Type: {typeLabels[alert.type]}</span> &middot;
                                        <span> Status: <span className={`font-semibold ${alert.status === 'active' ? 'text-green-600' : 'text-gray-600'}`}>{alert.status.toUpperCase()}</span></span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {filteredAlerts.length === 0 && <div className="text-center py-12 bg-white rounded-xl shadow-lg"><p>No alerts match the current filters.</p></div>}
                </main>

                {/* Create Alert Modal */}
                {isModalOpen && (
                    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={closeCreateAlertModal}>
                        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
                            <div className="flex justify-between items-center p-6 border-b border-gray-200">
                                <h3 className="text-xl font-semibold text-gray-900">Create New Alert</h3>
                                <button onClick={closeCreateAlertModal} className="p-1 rounded-full text-gray-500 hover:bg-gray-200"><Icon name="x" className="w-5 h-5" /></button>
                            </div>
                            <form onSubmit={handleCreateAlert} className="p-6 space-y-4">
                                {[
                                    { id: 'temple', label: 'Temple', type: 'select', options: templesData },
                                    { id: 'type', label: 'Alert Type', type: 'select', options: Object.keys(typeLabels) },
                                    { id: 'severity', label: 'Severity', type: 'select', options: ['high', 'medium', 'low'] }
                                ].map(field => (
                                    <div key={field.id}>
                                        <label htmlFor={field.id} className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                                        <select id={field.id} value={newAlert[field.id]} onChange={e => setNewAlert({ ...newAlert, [field.id]: e.target.value })} required className="w-full bg-gray-50 border-gray-300 rounded-lg shadow-sm focus:ring-purple-500 focus:border-purple-500">
                                            <option value="">Select {field.label.toLowerCase()}...</option>
                                            {field.options.map(opt => <option key={opt} value={opt}>{opt.charAt(0).toUpperCase() + opt.slice(1).replace('_', ' ')}</option>)}
                                        </select>
                                    </div>
                                ))}
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                    <textarea id="message" rows="3" required value={newAlert.message} onChange={e => setNewAlert({ ...newAlert, message: e.target.value })} placeholder="Enter alert message..." className="w-full bg-gray-50 border-gray-300 rounded-lg shadow-sm focus:ring-purple-500 focus:border-purple-500"></textarea>
                                </div>
                                <div className="flex justify-end gap-4 pt-4">
                                    <button type="button" onClick={closeCreateAlertModal} className="px-4 py-2 text-sm font-semibold bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-100 transition-colors">Cancel</button>
                                    <button type="submit" className="px-4 py-2 text-sm font-semibold text-white bg-purple-600 rounded-lg shadow-sm hover:bg-purple-700 transition-colors">Create Alert</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}