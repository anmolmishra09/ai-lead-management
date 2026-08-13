import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Button from '../components/ui/Button';
import Table from '../components/ui/Table';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Badge from '../components/ui/Badge';

const LeadsPage = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    priority: '',
    status: '',
    service: '',
    dateFrom: '',
    dateTo: ''
  });
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });

  // Priority options
  const priorityOptions = [
    { value: 'HOT', label: 'HOT' },
    { value: 'WARM', label: 'WARM' },
    { value: 'COLD', label: 'COLD' }
  ];

  // Status options
  const statusOptions = [
    { value: 'New', label: 'New' },
    { value: 'Contacted', label: 'Contacted' },
    { value: 'Responded', label: 'Responded' },
    { value: 'Follow-Up', label: 'Follow-Up' },
    { value: 'Converted', label: 'Converted' },
    { value: 'Lost', label: 'Lost' }
  ];

  // Service options
  const serviceOptions = [
    { value: 'Web Development', label: 'Web Development' },
    { value: 'Mobile App Development', label: 'Mobile App Development' },
    { value: 'AI Development', label: 'AI Development' },
    { value: 'UI/UX Design', label: 'UI/UX Design' },
    { value: 'Cloud Services', label: 'Cloud Services' },
    { value: 'Other', label: 'Other' }
  ];

  useEffect(() => {
    // Simulate fetching leads from API
    const fetchLeads = async () => {
      try {
        setLoading(true);
        // TODO: Replace with actual API call
        // const response = await api.get('/leads');
        // setLeads(response.data);

        // Mock data for now
        const mockLeads = [
          {
            id: 1,
            name: 'Rahul Sharma',
            email: 'rahul@example.com',
            phone: '+91XXXXXXXXXX',
            company: 'ABC Technologies',
            service: 'Web Development',
            budget: '$5,000-$10,000',
            leadScore: 8,
            priority: 'HOT',
            status: 'New',
            createdAt: '2026-08-08'
          },
          {
            id: 2,
            name: 'Priya Patel',
            email: 'priya@example.com',
            phone: '+91XXXXXXXXXX',
            company: 'XYZ Corp',
            service: 'Mobile App Development',
            budget: '$1,000-$5,000',
            leadScore: 5,
            priority: 'WARM',
            status: 'Contacted',
            createdAt: '2026-08-07'
          },
          {
            id: 3,
            name: 'Arjun Singh',
            email: 'arjun@example.com',
            phone: '+91XXXXXXXXXX',
            company: 'PQR Industries',
            service: 'AI Development',
            budget: '<$1,000',
            leadScore: 3,
            priority: 'COLD',
            status: 'New',
            createdAt: '2026-08-06'
          }
        ];
        setLeads(mockLeads);
      } catch (error) {
        console.error('Failed to fetch leads:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

  // Filter leads based on search and filter values
  const filteredLeads = leads.filter(lead => {
    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      const matchesSearch =
        lead.name.toLowerCase().includes(searchTerm) ||
        lead.email.toLowerCase().includes(searchTerm) ||
        lead.company.toLowerCase().includes(searchTerm) ||
        lead.service.toLowerCase().includes(searchTerm);
      if (!matchesSearch) return false;
    }

    // Priority filter
    if (filters.priority && lead.priority !== filters.priority) return false;

    // Status filter
    if (filters.status && lead.status !== filters.status) return false;

    // Service filter
    if (filters.service && lead.service !== filters.service) return false;

    return true;
  });

  // Sort leads
  const sortedLeads = [...filteredLeads].sort((a, b) => {
    if (sortConfig.direction === 'asc') {
      return a[sortConfig.key] > b[sortConfig.key] ? 1 : -1;
    } else {
      return b[sortConfig.key] > a[sortConfig.key] ? 1 : -1;
    }
  });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  return (
    <DashboardLayout>
      <div className="leads-page">
        <div className="page-header">
          <h1 className="page-title">Leads Management</h1>
          <Button
            variant="contained"
            color="primary"
            size="medium"
            startIcon="����"
          >
            Add Lead
          </Button>
        </div>

        {/* Filters Section */}
        <div className="filters-section">
          <div className="filters-row">
            <div className="filter-group">
              <Input
                placeholder="Search leads..."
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
              <Select
                placeholder="Service"
                value={filters.service}
                onChange={(e) => setFilters(prev => ({ ...prev, service: e.target.value }))}
                options={serviceOptions}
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
                    service: '',
                    dateFrom: '',
                    dateTo: ''
                  });
                }}
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Leads Table */}
        <div className="table-section">
          <Table
            columns={[
              { key: 'name', label: 'Name' },
              { key: 'email', label: 'Email' },
              { key: 'company', label: 'Company' },
              { key: 'service', label: 'Service' },
              {
                key: 'leadScore',
                label: 'Lead Score',
                render: (lead) => (
                  <div className="lead-score">
                    <Badge
                      variant={lead.priority === 'HOT' ? 'error' : lead.priority === 'WARM' ? 'warning' : 'info'}
                    >
                      {lead.leadScore}
                    </Badge>
                  </div>
                )
              },
              {
                key: 'priority',
                label: 'Priority',
                render: (lead) => (
                  <Badge
                    variant={lead.priority === 'HOT' ? 'error' : lead.priority === 'WARM' ? 'warning' : 'info'}
                  >
                    {lead.priority}
                  </Badge>
                )
              },
              {
                key: 'status',
                label: 'Status',
                render: (lead) => {
                  const statusVariants = {
                    New: 'info',
                    Contacted: 'primary',
                    Responded: 'success',
                    'Follow-Up': 'warning',
                    Converted: 'success',
                    Lost: 'error'
                  };
                  return (
                    <Badge variant={statusVariants[lead.status] || 'secondary'}>
                      {lead.status}
                    </Badge>
                  );
                }
              },
              { key: 'createdAt', label: 'Created At' },
              {
                key: 'actions',
                label: 'Actions',
                render: (lead) => (
                  <div className="action-buttons">
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                    >
                      View
                    </Button>
                    <Button
                      variant="outlined"
                      color="secondary"
                      size="small"
                    >
                      Edit
                    </Button>
                  </div>
                )
              }
            ]}
            data={sortedLeads}
            loading={loading}
            emptyMessage="No leads found matching your criteria"
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default LeadsPage;