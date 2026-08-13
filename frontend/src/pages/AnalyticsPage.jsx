import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const AnalyticsPage = () => {
  const [analyticsData, setAnalyticsData] = useState({
    conversionRate: 14.5,
    totalLeads: 124,
    convertedLeads: 18,
    hotLeads: 32,
    warmLeads: 51,
    coldLeads: 41,
    followUpsSent: 76,
    leadsByService: [
      { service: 'Web Development', count: 45 },
      { service: 'Mobile App Development', count: 32 },
      { service: 'AI Development', count: 20 },
      { service: 'UI/UX Design', count: 15 },
      { service: 'Cloud Services', count: 10 },
      { service: 'Other', count: 2 }
    ],
    leadsByStatus: [
      { status: 'New', count: 35 },
      { status: 'Contacted', count: 28 },
      { status: 'Responded', count: 22 },
      { status: 'Follow-Up', count: 18 },
      { status: 'Converted', count: 18 },
      { status: 'Lost', count: 3 }
    ]
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching analytics data from API
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        // TODO: Replace with actual API call
        // const response = await api.get('/analytics');
        // setAnalyticsData(response.data);

        // Mock data is already set in useState
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch analytics data:', error);
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  return (
    <DashboardLayout>
      <div className="analytics-page">
        <h1 className="page-title">Analytics</h1>

        {/* Key Metrics */}
        <div className="metrics-grid">
          <Card
            title="Total Leads"
            value={analyticsData.totalLeads}
            icon="👤"
            color="primary"
          />
          <Card
            title="Converted Leads"
            value={analyticsData.convertedLeads}
            icon="✔"
            color="success"
          />
          <Card
            title="Conversion Rate"
            value={`${analyticsData.conversionRate}%`}
            icon="📈"
            color="secondary"
          />
          <Card
            title="Hot Leads"
            value={analyticsData.hotLeads}
            icon="🔥"
            color="error"
          />
          <Card
            title="Follow-Ups Sent"
            value={analyticsData.followUpsSent}
            icon="📨"
            color="warning"
          />
        </div>

        {/* Charts Section */}
        <div className="charts-section">
          <div className="chart-card">
            <h2 className="chart-title">Leads by Service</h2>
            {/* TODO: Add actual chart component */}
            <div className="chart-placeholder">
              <p>Pie chart showing distribution of leads by service type</p>
              {analyticsData.leadsByService.map((item, index) => (
                <div key={index} className="chart-item">
                  <span className="chart-label">{item.service}:</span>
                  <span className="chart-value">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="chart-card">
            <h2 className="chart-title">Leads by Status</h2>
            {/* TODO: Add actual chart component */}
            <div className="chart-placeholder">
              <p>Bar chart showing distribution of leads by status</p>
              {analyticsData.leadsByStatus.map((item, index) => (
                <div key={index} className="chart-item">
                  <span className="chart-label">{item.status}:</span>
                  <span className="chart-value">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Insights Section */}
        <div className="insights-section">
          <h2 className="section-title">Key Insights</h2>
          <div className="insights-grid">
            <div className="insight-card">
              <h3>ï¿½ï¿½ï¿½ï¿½ Highest Converting Service</h3>
              <p>Web Development leads have the highest conversion rate at 22%</p>
            </div>
            <div className="insight-card">
              <h3>ï¿½ï¿½ï¿½ï¿½ï¿½ï¿½ï¿½ Follow-Up Effectiveness</h3>
              <p>Leads contacted within 24 hours are 3x more likely to convert</p>
            </div>
            <div className="insight-card">
              <h3>ï¿½ï¿½ï¿½ï¿½ï¿½ï¿½ï¿½ Seasonal Trends</h3>
              <p>Lead volume peaks during Q1 and Q3</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AnalyticsPage;
