import axios from 'axios';

// AI service for lead qualification
const aiService = {
  // Qualify a lead using AI
  qualifyLead: async (leadData) => {
    try {
      // In a real implementation, this would call Gemini or OpenAI API
      // For now, we'll return a mock qualification based on our helper function

      // Import helpers (in real code, this would be done properly)
      const { calculateLeadScore } = await import('../utils/helpers');

      const score = calculateLeadScore(leadData);

      // Determine priority based on score
      let priority = 'COLD';
      let intent = 'Low purchase intent';
      let urgency = 'Low';
      let summary = 'The lead shows minimal engagement.';
      let recommendedAction = 'Nurture with educational content';
      let suggestedReply = 'Thank you for your interest. We will be in touch with more information.';

      if (score >= 7) {
        priority = 'HOT';
        intent = 'High purchase intent';
        urgency = 'High';
        summary = 'The company is actively looking for a solution and has clear budget and timeline.';
        recommendedAction = 'Contact within 24 hours for detailed discussion';
        suggestedReply = 'Thank you for reaching out. I can see you have a clear need for our services. Would you be available for a call tomorrow to discuss your requirements in detail?';
      } else if (score >= 4) {
        priority = 'WARM';
        intent = 'Moderate purchase interest';
        urgency = 'Medium';
        summary = 'The lead shows some interest but needs more information or has some uncertainties.';
        recommendedAction = 'Follow up within 3-5 days with additional information';
        suggestedReply = 'Thanks for your inquiry. I have some additional information that might be helpful for your evaluation. Can I schedule a brief call to go over it?';
      }

      return {
        lead_score: score,
        priority,
        intent,
        urgency,
        summary,
        recommended_action: recommendedAction,
        suggested_reply: suggestedReply
      };
    } catch (error) {
      console.error('Error qualifying lead with AI:', error);
      throw error;
    }
  },

  // Generate follow-up email content
  generateFollowUp: async (leadData, followUpNumber, previousEmail = '') => {
    try {
      const { name, company, service, message } = leadData;

      let emailContent = '';

      if (followUpNumber === 1) {
        // First follow-up
        emailContent = `Hi ${name},\n\nI hope you're doing well. I wanted to follow up on my previous email regarding your ${service} needs for ${company}.\n\nHave you had a chance to review the information I sent over? I'd be happy to answer any questions you might have.\n\nBest regards,\nAI Lead Management Team`;
      } else if (followUpNumber === 2) {
        // Second follow-up
        emailContent = `Hi ${name},\n\nFollowing up on my previous messages about your ${service} project. I understand you might be busy, but I wanted to check in and see if you've made any progress on your evaluation.\n\nIf you have any questions or need additional information, please don't hesitate to reach out.\n\nBest regards,\nAI Lead Management Team`;
      } else if (followUpNumber === 3) {
        // Third/final follow-up
        emailContent = `Hi ${name},\n\nThis is my final follow-up regarding your ${service} needs for ${company}. I'll be closing out this thread unless I hear from you, but please know I'm here to help whenever you're ready to move forward.\n\nIf your priorities have changed or you've selected another provider, I completely understand and wish you the best with your project.\n\nBest regards,\nAI Lead Management Team`;
      }

      // Ensure we don't repeat the exact same email
      if (previousEmail && emailContent === previousEmail) {
        // Add a slight variation
        emailContent = emailContent.replace('Best regards', 'Warm regards');
      }

      return emailContent;
    } catch (error) {
      console.error('Error generating follow-up email:', error);
      throw error;
    }
  }
};

export default aiService;