import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';

const SettingsPage = () => {
  const [settings] = useState({
    notifications: {
      emailAlerts: true,
      hotLeadAlerts: true,
      followUpReminders: true
    },
    integrations: {
      n8nWebhookUrl: '',
      googleSheetsId: '',
      geminiApiKey: '',
      openaiApiKey: '',
      gmailEmail: ''
    },
    preferences: {
      dateFormat: 'MM/DD/YYYY',
      timeZone: 'UTC',
      itemsPerPage: 25
    }
  });
  const [editedField, setEditedField] = useState(null);
  const [editValue, setEditValue] = useState('');

  const handleEdit = (fieldPath, currentValue) => {
    setEditedField(fieldPath);
    setEditValue(currentValue);
  };

  const handleSave = async (fieldPath, newValue) => {
    // TODO: Save to backend or local storage
    console.log(`Saving ${fieldPath}:`, newValue);
    setEditedField(null);
    alert('Settings saved successfully!');
  };

  const handleCancel = () => {
    setEditedField(null);
    setEditValue('');
  };

  return (
    <DashboardLayout>
      <div className="settings-page">
        <h1 className="page-title">Settings</h1>

        {/* Notifications Section */}
        <div className="settings-section">
          <h2 className="section-title">Notifications</h2>
          <Card>
            <div className="settings-group">
              <div className="setting-item">
                <span>Email Alerts for New Leads</span>
                {editedField === 'notifications.emailAlerts' ? (
                  <>
                    <Input
                      type="checkbox"
                      checked={editValue === 'true' || editValue === true}
                      onChange={(e) => setEditValue(e.target.checked)}
                    />
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() => handleSave('notifications.emailAlerts', e.target.checked)}
                    >
                      Save
                    </Button>
                    <Button
                      variant="text"
                      color="error"
                      size="small"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <input
                      type="checkbox"
                      checked={settings.notifications.emailAlerts}
                      readOnly
                    />
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={() => handleEdit('notifications.emailAlerts', settings.notifications.emailAlerts)}
                    >
                      Edit
                    </Button>
                  </>
                )}
              </div>

              <div className="setting-item">
                <span>Hot Lead Alerts</span>
                {editedField === 'notifications.hotLeadAlerts' ? (
                  <>
                    <Input
                      type="checkbox"
                      checked={editValue === 'true' || editValue === true}
                      onChange={(e) => setEditValue(e.target.checked)}
                    />
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() => handleSave('notifications.hotLeadAlerts', e.target.checked)}
                    >
                      Save
                    </Button>
                    <Button
                      variant="text"
                      color="error"
                      size="small"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <input
                      type="checkbox"
                      checked={settings.notifications.hotLeadAlerts}
                      readOnly
                    />
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={() => handleEdit('notifications.hotLeadAlerts', settings.notifications.hotLeadAlerts)}
                    >
                      Edit
                    </Button>
                  </>
                )}
              </div>

              <div className="setting-item">
                <span>Follow-Up Reminders</span>
                {editedField === 'notifications.followUpReminders' ? (
                  <>
                    <Input
                      type="checkbox"
                      checked={editValue === 'true' || editValue === true}
                      onChange={(e) => setEditValue(e.target.checked)}
                    />
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() => handleSave('notifications.followUpReminders', e.target.checked)}
                    >
                      Save
                    </Button>
                    <Button
                      variant="text"
                      color="error"
                      size="small"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <input
                      type="checkbox"
                      checked={settings.notifications.followUpReminders}
                      readOnly
                    />
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={() => handleEdit('notifications.followUpReminders', settings.notifications.followUpReminders)}
                    >
                      Edit
                    </Button>
                  </>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Integrations Section */}
        <div className="settings-section">
          <h2 className="section-title">Integrations</h2>
          <Card>
            <div className="settings-group">
              <div className="setting-item">
                <span>n8n Webhook URL</span>
                {editedField === 'integrations.n8nWebhookUrl' ? (
                  <>
                    <Input
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="Enter n8n webhook URL"
                    />
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() => handleSave('integrations.n8nWebhookUrl', editValue)}
                    >
                      Save
                    </Button>
                    <Button
                      variant="text"
                      color="error"
                      size="small"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Input
                      value={settings.integrations.n8nWebhookUrl}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="Enter n8n webhook URL"
                      readOnly
                    />
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={() => handleEdit('integrations.n8nWebhookUrl', settings.integrations.n8nWebhookUrl)}
                    >
                      Edit
                    </Button>
                  </>
                )}
              </div>

              <div className="setting-item">
                <span>Google Sheets ID</span>
                {editedField === 'integrations.googleSheetsId' ? (
                  <>
                    <Input
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="Enter Google Sheets ID"
                    />
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() => handleSave('integrations.googleSheetsId', editValue)}
                    >
                      Save
                    </Button>
                    <Button
                      variant="text"
                      color="error"
                      size="small"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Input
                      value={settings.integrations.googleSheetsId}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="Enter Google Sheets ID"
                      readOnly
                    />
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={() => handleEdit('integrations.googleSheetsId', settings.integrations.googleSheetsId)}
                    >
                      Edit
                    </Button>
                  </>
                )}
              </div>

              <div className="setting-item">
                <span>Gemini API Key</span>
                {editedField === 'integrations.geminiApiKey' ? (
                  <>
                    <Input
                      type="password"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="Enter Gemini API key"
                    />
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() => handleSave('integrations.geminiApiKey', editValue)}
                    >
                      Save
                    </Button>
                    <Button
                      variant="text"
                      color="error"
                      size="small"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Input
                      type="password"
                      value={settings.integrations.geminiApiKey}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="Enter Gemini API key"
                      readOnly
                    />
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={() => handleEdit('integrations.geminiApiKey', settings.integrations.geminiApiKey)}
                    >
                      Edit
                    </Button>
                  </>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Preferences Section */}
        <div className="settings-section">
          <h2 className="section-title">Preferences</h2>
          <Card>
            <div className="settings-group">
              <div className="setting-item">
                <span>Date Format</span>
                {editedField === 'preferences.dateFormat' ? (
                  <>
                    <Select
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      options={[
                        { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
                        { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
                        { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' }
                      ]}
                    />
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() => handleSave('preferences.dateFormat', editValue)}
                    >
                      Save
                    </Button>
                    <Button
                      variant="text"
                      color="error"
                      size="small"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Select
                      value={settings.preferences.dateFormat}
                      onChange={(e) => setEditValue(e.target.value)}
                      options={[
                        { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
                        { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
                        { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' }
                      ]}
                      readOnly
                    />
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={() => handleEdit('preferences.dateFormat', settings.preferences.dateFormat)}
                    >
                      Edit
                    </Button>
                  </>
                )}
              </div>

              <div className="setting-item">
                <span>Time Zone</span>
                {editedField === 'preferences.timeZone' ? (
                  <>
                    <Input
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="Enter time zone (e.g., UTC, EST)"
                    />
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() => handleSave('preferences.timeZone', editValue)}
                    >
                      Save
                    </Button>
                    <Button
                      variant="text"
                      color="error"
                      size="small"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Input
                      value={settings.preferences.timeZone}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="Enter time zone (e.g., UTC, EST)"
                      readOnly
                    />
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={() => handleEdit('preferences.timeZone', settings.preferences.timeZone)}
                    >
                      Edit
                    </Button>
                  </>
                )}
              </div>

              <div className="setting-item">
                <span>Items Per Page</span>
                {editedField === 'preferences.itemsPerPage' ? (
                  <>
                    <Input
                      type="number"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      min="10"
                      max="100"
                    />
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() => handleSave('preferences.itemsPerPage', parseInt(editValue, 10))}
                    >
                      Save
                    </Button>
                    <Button
                      variant="text"
                      color="error"
                      size="small"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Input
                      type="number"
                      value={settings.preferences.itemsPerPage}
                      onChange={(e) => setEditValue(e.target.value)}
                      min="10"
                      max="100"
                      readOnly
                    />
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={() => handleEdit('preferences.itemsPerPage', settings.preferences.itemsPerPage)}
                    >
                      Edit
                    </Button>
                  </>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Actions Section */}
        <div className="settings-actions">
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => {
              // TODO: Reset to defaults
              alert('Settings reset to defaults!');
            }}
          >
            Reset to Defaults
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={() => {
              // TODO: Export settings
              alert('Settings exported!');
            }}
          >
            Export Settings
          </Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={() => {
              // TODO: Import settings
              alert('Settings imported!');
            }}
          >
            Import Settings
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;