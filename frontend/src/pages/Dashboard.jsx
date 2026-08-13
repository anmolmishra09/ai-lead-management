import { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalLeads: 0,
    hotLeads: 0,
    warmLeads: 0,
    coldLeads: 0,
    newLeads: 0,
    followUpsDue: 0,
    responseRate: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // TODO: Replace with actual API call
        // const response = await api.get('/dashboard/stats');
        // setStats(response.data);

        setStats({
          totalLeads: 124,
          hotLeads: 32,
          warmLeads: 51,
          coldLeads: 41,
          newLeads: 18,
          followUpsDue: 22,
          responseRate: 68
        });
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="dashboard-page flex justify-center items-center min-h-[300px]">
          <p>Loading dashboard stats...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="dashboard-page">
        <h1 className="page-title">Dashboard</h1>
        <div className="stats-grid">
          {/* Total Leads */}
          <Card
            title="Total Leads"
            value={stats.totalLeads}
            icon="👤"
            color="primary"
          />

          {/* Hot Leads */}
          <Card
            title="Hot Leads"
            value={stats.hotLeads}
            icon="🔥"
            color="error"
          />

          {/* Warm Leads */}
          <Card
            title="Warm Leads"
            value={stats.warmLeads}
            icon="☀"
            color="warning"
          />

          {/* Cold Leads */}
          <Card
            title="Cold Leads"
            value={stats.coldLeads}
            icon="❄"
            color="info"
          />

          {/* New Leads */}
          <Card
            title="New Leads"
            value={stats.newLeads}
            icon="✨"
            color="secondary"
          />

          {/* Follow-Ups Due */}
          <Card
            title="Follow-Ups Due"
            value={stats.followUpsDue}
            icon="🔔"
            color="warning"
          />

          {/* Response Rate */}
          <Card
            title="Response Rate"
            value={`${stats.responseRate}%`}
            icon="📈"
            color="success"
          />
        </div>

        {/* Recent Activity Section */}
        <div className="recent-activity">
          <h2 className="section-title">Recent Activity</h2>
          <div className="placeholder-content">
            <p>Recent activity will be displayed here.</p>
            <Button variant="outlined" color="primary">
              View All Leads
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
