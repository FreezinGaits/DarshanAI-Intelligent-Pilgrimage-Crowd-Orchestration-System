import React from 'react';
import { Link } from 'react-router-dom';
import './YatraZen.css'; // New CSS file for the landing page

const LandingPage = () => {
  return (
    <div className="landing-container">
      <div className="landing-overlay"></div>
      <div className="landing-content">
        <h1 className="landing-title">YatraZEN</h1>
        <p className="landing-subtitle">
          Intelligent Crowd Management for Sacred Spaces
        </p>
        <p className="landing-description">
          Gain real-time insights, predict visitor traffic, and ensure a safe and serene experience for every devotee.
        </p>
        <Link to="/overview" className="landing-button">
          Enter Dashboard
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;
