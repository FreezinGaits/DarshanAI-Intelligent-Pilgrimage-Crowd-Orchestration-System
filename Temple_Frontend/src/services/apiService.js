// src/services/apiService.js

// Sample data to simulate a database
const mockTemples = [
    { id: 't001', name: 'Golden Temple', capacity: 10000 },
    { id: 't002', name: 'Vaishno Devi', capacity: 15000 },
    { id: 't003', name: 'Kashi Vishwanath', capacity: 5000 },
    { id: 't004', name: 'Tirupati Balaji', capacity: 20000 },
];

const mockRealtimeData = [
    { templeId: 't001', templeName: 'Golden Temple', capacity: 10000, currentCount: 8200, trend: 'increasing' },
    { templeId: 't002', templeName: 'Vaishno Devi', capacity: 15000, currentCount: 8500, trend: 'stable' },
    { templeId: 't003', templeName: 'Kashi Vishwanath', capacity: 5000, currentCount: 1500, trend: 'decreasing' },
    { templeId: 't004', templeName: 'Tirupati Balaji', capacity: 20000, currentCount: 19100, trend: 'increasing' },
];

// This function slightly randomizes the data to simulate live changes
const getSimulatedData = () => {
    return mockRealtimeData.map(temple => {
        const change = Math.floor(Math.random() * 200) - 100; // Fluctuation between -100 and +100
        const newCount = Math.max(0, temple.currentCount + change); // Ensure count doesn't go below 0
        return {
            ...temple,
            currentCount: newCount,
            trend: change > 20 ? 'increasing' : change < -20 ? 'decreasing' : 'stable',
        };
    });
};

const api = {
    getRealtimeData: () => {
        console.log("API: Fetching real-time data...");
        return new Promise(resolve => {
            setTimeout(() => resolve(getSimulatedData()), 500); // Simulate network delay
        });
    },
    getTemples: () => {
        console.log("API: Fetching temple list...");
        return new Promise(resolve => {
            setTimeout(() => resolve(mockTemples), 200); // Simulate network delay
        });
    },
    submitManualCount: (data) => {
        console.log("API: Submitting manual count...", data);
        return new Promise(resolve => {
            setTimeout(() => {
                // In a real API, you would update your database here
                resolve({ success: true, message: "Count received." });
            }, 500); // Simulate network delay
        });
    }
};

export default api;