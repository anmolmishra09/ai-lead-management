const leadService = require('../services/leadService');
const aiService = require('../services/aiService');
const { gmail } = require('../services/googleService');
require('dotenv').config();

/**
 * GET /leads
 * Get all leads
 */
exports.getLeads = async (req, res) => {
  try {
    const leads = await leadService.getLeads();
    res.status(200).json(leads);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * POST /leads
 * Create a new lead
 * Steps:
 * 1. Validate and classify the lead using AI
 * 2. Add the lead to Google Sheets with the AI results
 */
exports.createLead = async (req, res) => {
  try {
    const leadData = req.body;

    // Use AI to validate and classify the lead
    const aiResult = await aiService.validateAndClassifyLead(leadData);

    // Combine the lead data with AI results
    const leadToAdd = {
      ...leadData,
      ...aiResult,
      createdAt: new Date().toISOString(),
    };

    // Add to Google Sheets
    const addedLead = await leadService.addLead(leadToAdd);

    res.status(201).json(addedLead);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * GET /leads/:id
 * Get a lead by ID (row number)
 */
exports.getLeadById = async (req, res) => {
  try {
    const leadId = parseInt(req.params.id, 10);
    const leads = await leadService.getLeads();
    const lead = leads.find(l => l.id === leadId);
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    res.status(200).json(lead);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * PUT /leads/:id
 * Update a lead
 */
exports.updateLead = async (req, res) => {
  try {
    const leadId = parseInt(req.params.id, 10);
    const leadData = req.body;

    // Update in Google Sheets
    const updatedLead = await leadService.updateLead(leadId, leadData);

    res.status(200).json(updatedLead);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * DELETE /leads/:id
 * Delete a lead (mark as deleted)
 */
exports.deleteLead = async (req, res) => {
  try {
    const leadId = parseInt(req.params.id, 10);
    const deletedLead = await leadService.deleteLead(leadId);

    res.status(200).json(deletedLead);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * POST /leads/:id/followup
 * Generate a follow-up email for a lead and optionally send it
 */
exports.generateFollowUp = async (req, res) => {
  try {
    const leadId = parseInt(req.params.id, 10);
    const { sendEmail } = req.query; // Optional: if true, send the email via Gmail

    // Get the lead
    const leads = await leadService.getLeads();
    const lead = leads.find(l => l.id === leadId);
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    // Generate follow-up email using AI
    const emailContent = await aiService.generateFollowUpEmail(lead, lead.category || 'Unknown');

    // If requested, send the email via Gmail
    if (sendEmail === 'true') {
      // We need the lead's email address
      const toEmail = lead.email;
      if (!toEmail) {
        return res.status(400).json({ error: 'Lead does not have an email address' });
      }

      const subject = `Follow-up regarding your inquiry`;
      const text = emailContent;

      // Create the email message
      const message = [
        `To: ${toEmail}`,
        `Subject: ${subject}`,
        '', // Empty line between headers and body
        text,
      ].join('\n');

      // Encode the message in base64url (required by Gmail API)
      const encodedMessage = Buffer.from(message)
        .toString('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');

      // Send the email
      await gmail.users.messages.send({
        userId: 'me',
        requestBody: {
          raw: encodedMessage,
        },
      });

      res.status(200).json({
        message: 'Follow-up email generated and sent',
        emailContent,
      });
    } else {
      res.status(200).json({
        message: 'Follow-up email generated',
        emailContent,
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = exports;