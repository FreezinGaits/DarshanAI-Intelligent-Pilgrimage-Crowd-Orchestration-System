import React from 'react';

const Prediction = () => {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Crowd Predictions 🔮</h1>
      
      {/* Introduction/Description */}
      <p className="text-lg text-gray-700 mb-8 max-w-2xl">
        Welcome to the Predictions Hub. Here, you can view insights, trends, and future estimations generated from various data sources. Explore our models or contribute your own forecasts!
      </p>

      {/* Section for Prediction Categories/Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {/* Card 1: Overall Accuracy */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Overall Model Accuracy</h2>
          <p className="text-4xl font-bold text-green-600 mb-2">87%</p>
          <p className="text-gray-600">Based on historical data and validation sets.</p>
        </div>
        
        {/* Card 2: Active Predictions */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Active Forecasts</h2>
          <p className="text-4xl font-bold text-blue-600 mb-2">12</p>
          <p className="text-gray-600">Predictions currently being tracked.</p>
        </div>

        {/* Card 3: Newest Insight */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Latest Prediction</h2>
          <p className="text-lg font-medium text-gray-900 mb-2">Temple Visitor Surge (Next Quarter)</p>
          <p className="text-gray-600 text-sm">Forecasted increase of 15% due to upcoming festivals.</p>
        </div>
      </div>

      {/* Placeholder for Charts/Graphs */}
      <div className="bg-white shadow rounded-lg p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Visual Data Trends</h2>
        <div className="h-64 bg-gray-100 flex items-center justify-center rounded-md border-2 border-dashed border-gray-300 text-gray-500">
          <p>Placeholder for a chart/graph (e.g., visitor predictions over time)</p>
        </div>
      </div>

      {/* Section for Individual Prediction Listings */}
      <div className="bg-white shadow rounded-lg p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Detailed Prediction List</h2>
        <ul className="divide-y divide-gray-200">
          <li className="py-4 flex justify-between items-center">
            <div>
              <p className="text-lg font-medium text-gray-900">Temple X - Q3 Visitor Count</p>
              <p className="text-sm text-gray-600">Forecast: 50,000 visitors (±5%)</p>
            </div>
            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-medium rounded-full">In Progress</span>
          </li>
          <li className="py-4 flex justify-between items-center">
            <div>
              <p className="text-lg font-medium text-gray-900">Festival Y - Crowd Density (Peak Day)</p>
              <p className="text-sm text-gray-600">Forecast: High density in sector B</p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">Completed (Accurate)</span>
          </li>
          <li className="py-4 flex justify-between items-center">
            <div>
              <p className="text-lg font-medium text-gray-900">Donation Trends - Holiday Season</p>
              <p className="text-sm text-gray-600">Forecast: 20% increase in online donations</p>
            </div>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">Pending Data</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Prediction;