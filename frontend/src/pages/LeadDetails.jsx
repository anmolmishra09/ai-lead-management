import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Modal from '../components/ui/Modal';

const LeadDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [emailContent, setEmailContent] = useState('');

  useEffect(() => {
    // Simulate fetching lead details from API
    const fetchLead = async () => {
      try {
        setLoading(true);
        // TODO: Replace with actual API call
        // const response = await api.get(`/leads/${id}`);
        // setLead(response.data);

        // Mock data for now
        if (id === '1') {
          setLead({
            id: 1,
            name: 'Rahul Sharma',
            email: 'rahul@example.com',
            phone: '+91XXXXXXXXXX',
            company: 'ABC Technologies',
            service: 'Web Development',
            budget: '$5,000-$10,000',
            message: 'We need a professional website for our company.',
            leadScore: 8,
            priority: 'HOT',
            intent: 'High purchase intent',
            urgency: 'High',
            summary: 'The company is actively looking for a web development partner.',
            recommendedAction: 'Contact within 24 hours',
            suggestedReply: 'Thank you for contacting us...',
            status: 'New',
            createdAt: '2026-08-08',
            lastContacted: null,
            nextFollowUp: '2026-08-10',
            responseReceived: false,
            followUpCount: 0,
            emailsSent: 0
          });
        }
      } catch (error) {
        console.error('Failed to fetch lead details:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchLead();
    }
  }, [id]);

  const handleCloseModal = () => {
    setModalIsOpen(false);
    setEmailContent('');
  };

  const handleSendEmail = () => {
    // TODO: Implement email sending logic
    console.log('Sending email:', emailContent);
    alert('Email sent successfully!');
    handleCloseModal();
  };

  if (!lead) {
    if (loading) {
      return (
        <DashboardLayout>
          <div className="loading-page">
            <p>Loading lead details...</p>
          </div>
        </DashboardLayout>
      );
    }
    return (
      <DashboardLayout>
        <div className="not-found-page">
          <h2>Lead not found</h2>
          <p>The lead you're looking for does not exist.</p>
          <Button onClick={() => navigate('/leads')}>
            Back to Leads
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="lead-details-page">
        <div className="page-header">
          <h1 className="page-title">Lead Details</h1>
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => navigate('/leads')}
          >
            Back to Leads
          </Button>
        </div>

        <div className="details-grid">
          {/* Lead Information */}
          <div className="info-section">
            <h2 className="section-title">Lead Information</h2>
            <Card title="Name" value={lead.name} icon="����" />
            <Card title="Email" value={lead.email} icon="�����" />
            <Card title="Phone" value={lead.phone} icon="�����" />
            <Card title="Company" value={lead.company} icon="�����" />
            <Card title="Service" value={lead.service} icon="�����" />
            <Card title="Budget" value={lead.budget} icon="�����" />
            <Card title="Message" value={lead.message} icon="�����" />
          </div>

          {/* AI Analysis */}
          <div className="analysis-section">
            <h2 className="section-title">AI Analysis</h2>
            <Card title="Lead Score" value={lead.leadScore} icon="�����" />
            <Card title="Priority" value={lead.priority} icon="�����" />
            <Card title="Intent" value={lead.intent} icon="�����" />
            <Card title="Urgency" value={lead.urgency} icon="�����" />
            <Card title="Summary" value={lead.summary} icon="�����" />
            <Card title="Recommended Action" value={lead.recommendedAction} icon="�����" />
            <Card title="Suggested Reply" value={lead.suggestedReply} icon="�����" />
          </div>

          {/* Communication */}
          <div className="communication-section">
            <h2 className="section-title">Communication</h2>
            <Card title="Emails Sent" value={lead.emailsSent} icon="�����" />
            <Card title="Last Contact" value={lead.lastContacted || 'Never'} icon="�����" />
            <Card title="Next Follow-Up" value={lead.nextFollowUp || 'Not scheduled'} icon="�����" />
            <Card title="Response Status" value={lead.responseReceived ? 'Yes' : 'No'} icon="�����" />
            <Card title="Follow-Up Count" value={lead.followUpCount} icon="�����" />
          </div>

          {/* Actions */}
          <div className="actions-section">
            <h2 className="section-title">Actions</h2>
            <div className="actions-grid">
              <Button
                variant="contained"
                color="primary"
                onClick={() => {
                  setEmailContent(`Hi ${lead.name},\n\nThank you for reaching out regarding your ${lead.service} project.\n\nBased on the requirements you shared, we'd be happy to discuss the project and understand your goals in more detail.\n\nWould you be available for a quick call this week?\n\nBest regards,\nAI Lead Management Team`);
                  setModalIsOpen(true);
                }}
              >
                Send Email
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                onClick={() => {
                  // TODO: Implement schedule follow-up
                  alert('Follow-up scheduled!');
                }}
              >
                Schedule Follow-Up
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                onClick={() => {
                  // TODO: Update lead status to Contacted
                  alert('Lead marked as contacted!');
                }}
              >
                Mark as Contacted
              </Button>
              <Button
                variant="contained"
                color="success"
                onClick={() => {
                  // TODO: Update lead status to Converted
                  alert('Lead marked as converted!');
                }}
              >
                Mark as Converted
              </Button>
              <Button
                variant="outlined"
                color="error"
                onClick={() => {
                  // TODO: Update lead status to Lost
                  alert('Lead marked as lost!');
                }}
              >
                Mark as Lost
              </Button>
            </div>
          </div>
        </div>

        {/* Email Modal */}
        <Modal
          isOpen={modalIsOpen}
          onClose={handleCloseModal}
          title="Send Email"
          footerActions={
            <>
              <Button
                variant="outlined"
                color="secondary"
                onClick={handleCloseModal}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSendEmail}
              >
                Send Email
              </Button>
            </>
          }
        >
          <Input
            label="Email Content"
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
            placeholder="Enter your email message"
            type="textarea"
          />
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default LeadDetails;