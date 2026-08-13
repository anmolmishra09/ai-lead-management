import axios from 'axios';
import { useEnv } from '../hooks/useEnv';

// n8n service for webhook communication
const n8nService = {
  // Submit lead to n8n webhook
  submitLead: async (leadData) => {
    try {
      const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;
      if (!webhookUrl) {
        throw new Error('N8N_WEBHOOK_URL is not configured');
      }

      const response = await axios.post(webhookUrl, leadData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error submitting lead to n8n:', error);
      throw error;
    }
  },

  // Get workflow status or triggers
  triggerWorkflow: async (workflowName, data) => {
    try {
      // This would typically be an n8n API endpoint
      // For now, we'll simulate it
      console.log(`Triggering workflow ${workflowName} with data:`, data);
      return { success: true };
    } catch (error) {
      console.error(`Error triggering workflow ${workflowName}:`, error);
      throw error;
    }
  }
};

export default n8nService;