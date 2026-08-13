import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Button from '../components/ui/Button';
import Table from '../components/ui/Table';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Badge from '../components/ui/Badge';

const FollowUpsPage = () => {
  const [followUps, setFollowUps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    priority: '',
    status: '',
    dueDate: ''
  });

  // Define options arrays
  const priorityOptions = [
    { value: 'HOT', label: 'HOT' },
    { value: 'WARM', label: 'WARM' },
    { value: 'COLD', label: 'COLD' }
  ];

  const statusOptions = [
    { value: 'New', label: 'New' },
    { value: 'Contacted', label: 'Contacted' },
    { value: 'Responded', label: 'Responded' },
    { value: 'Follow-Up', label: 'Follow-Up' },
    { value: 'Converted', label: 'Converted' },
    { value: 'Lost', label: 'Lost' }
  ];

  useEffect(() => {
    // Simulate fetching follow-ups from API
    const fetchFollowUps = async () => {
      try {
        setLoading(true);
        // TODO: Replace with actual API call
        // const response = await api.get('/follow-ups');
        // setFollowUps(response.data);

        // Mock data for now
        const mockFollowUps = [
          {
            id: 1,
            leadName: 'Rahul Sharma',
            leadEmail: 'rahul@example.com',
            company: 'ABC Technologies',
            service: 'Web Development',
            priority: 'HOT',
            status: 'Follow-Up',
            dueDate: '2026-08-10',
            lastContacted: '2026-08-08',
            contactMethod: 'Email',
            notes: 'Initial contact made, awaiting response'
          },
          {
            id: 2,
            leadName: 'Priya Patel',
            leadEmail: 'priya@example.com',
            company: 'XYZ Corp',
            service: 'Mobile App Development',
            priority: 'WARM',
            status: 'Follow-Up',
            dueDate: '2026-08-12',
            lastContacted: '2026-08-07',
            contactMethod: 'Phone',
            notes: 'Left voicemail, will follow up in 2 days'
          }
        ];
        setFollowUps(mockFollowUps);
      } catch (error) {
        console.error('Failed to fetch follow-ups:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFollowUps();
  }, []);

  // Filter follow-ups based on search and filter values
  const filteredFollowUps = followUps.filter(followUp => {
    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      const matchesSearch =
        followUp.leadName.toLowerCase().includes(searchTerm) ||
        followUp.leadEmail.toLowerCase().includes(searchTerm) ||
        followUp.company.toLowerCase().includes(searchTerm) ||
        followUp.service.toLowerCase().includes(searchTerm);
      if (!matchesSearch) return false;
    }

    // Priority filter
    if (filters.priority && followUp.priority !== filters.priority) return false;

    // Status filter
    if (filters.status && followUp.status !== filters.status) return false;

    // Due date filter would go here if implemented

    return true;
  });

  return (
    <DashboardLayout>
      <div className="follow-ups-page">
        <h1 className="page-title">Follow-Ups Management</h1>

        {/* Filters Section */}
        <div className="filters-section">
          <div className="filters-row">
            <div className="filter-group">
              <Input
                placeholder="Search follow-ups..."
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              />
            </div>

            <div className="filter-group">
              <Select
                placeholder="Priority"
                value={filters.priority}
                onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value }))}
                options={priorityOptions}
              />
            </div>

            <div className="filter-group">
              <Select
                placeholder="Status"
                value={filters.status}
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                options={statusOptions}
              />
            </div>

            <div className="filter-group">
              <Button
                variant="outlined"
                color="secondary"
                onClick={() => {
                  setFilters({
                    search: '',
                    priority: '',
                    status: '',
                    dueDate: ''
                  });
                }}
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Follow-Ups Table */}
        <div className="table-section">
          <Table
            columns={[
              { key: 'leadName', label: 'Lead Name' },
              { key: 'leadEmail', label: 'Lead Email' },
              { key: 'company', label: 'Company' },
              { key: 'service', label: 'Service' },
              {
                key: 'priority',
                label: 'Priority',
                render: (followUp) => (
                  <Badge
                    variant={followUp.priority === 'HOT' ? 'error' : followUp.priority === 'WARM' ? 'warning' : 'info'}
                  >
                    {followUp.priority}
                  </Badge>
                )
              },
              {
                key: 'status',
                label: 'Status',
                render: (followUp) => {
                  const statusVariants = {
                    New: 'info',
                    Contacted: 'primary',
                    Responded: 'success',
                    'Follow-Up': 'warning',
                    Converted: 'success',
                    Lost: 'error'
                  };
                  return (
                    <Badge variant={statusVariants[followUp.status] || 'secondary'}>
                      {followUp.status}
                    </Badge>
                  );
                }
              },
              { key: 'dueDate', label: 'Due Date' },
              { key: 'lastContacted', label: 'Last Contacted' },
              { key: 'contactMethod', label: 'Contact Method' },
              { key: 'notes', label: 'Notes' }
            ]}
            data={filteredFollowUps}
            loading={loading}
            emptyMessage="No follow-ups found"
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FollowUpsPage;