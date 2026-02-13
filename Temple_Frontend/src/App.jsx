/* eslint-disable no-unused-vars */
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Layout from './Layout';

import Dashboard from './pages/Dashboard';
import Temples from './pages/Temple';
import Alerts from './pages/Alerts';
import Support from './pages/Support';
import Setting from './pages/Setting';
import Prediction from './pages/Prediction';
// import Prediction
import Monitoring from './pages/Monitoring';

import Overview from './pages/Overview';
import Chatbot from './pages/Chatbot';

const Placeholder = ({ title }) => (
    <div className="p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">{title}</h1>
        <p className="text-gray-600">Content for {title} is coming soon!</p>
    </div>
);


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          
          {/* Redirect root path to the new overview page */}
          <Route index element={<Navigate to="/overview" replace />} />
          
          {/* Add the route for the new Overview Page */}
          <Route path="overview" element={<Overview />} />

          <Route path="dashboard" element={<Dashboard />} />
          <Route path="temples" element={<Temples />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="prediction" element={<Prediction />} />
          <Route path="monitoring" element={<Monitoring />} />
          <Route path="support" element={<Support />} />
          <Route path="setting" element={<Setting />} />
          <Route path="help" element={<Placeholder title="Help & Support" />} />

          {/* <Route path="*" element={<Placeholder title="404 - Page Not Found" />} /> */}
        </Route>
          <Route path="chatbot" element={<Chatbot />} />
      </Routes>
    </Router>
  );
}

export default App;
