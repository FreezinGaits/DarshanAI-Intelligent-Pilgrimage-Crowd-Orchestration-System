import React from 'react';
import { Line } from 'react-chartjs-2'; // Changed here
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const VisitorTrendChart = () => {
    const data = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Actual Visitors',
            data: [8500, 9200, 8800, 9500, 11000, 12500, 12458],
            borderColor: '#8e44ad',
            backgroundColor: 'rgba(142, 68, 173, 0.1)',
            tension: 0.4,
            fill: true
        }, {
            label: 'Predicted Visitors',
            data: [8000, 9000, 8500, 9200, 10500, 12000, 11800],
            borderColor: '#3498db',
            borderDash: [5, 5],
            tension: 0.4,
            fill: false
        }]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true } }
    };

    return <Line data={data} options={options} />; // Changed here
};

export default VisitorTrendChart;