import React from 'react';
import LeadForm from '../components/forms/LeadForm';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="landing-container">
        <div className="landing-content">
          <h1 className="landing-title">AI Lead Management & Follow-Up Automation</h1>
          <p className="landing-subtitle">
            Streamline your lead qualification process with AI-powered insights and automated follow-ups.
          </p>
          <LeadForm />
        </div>
        <div className="landing-image">
          {/* Placeholder for illustration or image */}
          <div className="illustration-placeholder">
            <p>Illustration</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;