const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Import controllers
const leadController = require('./src/controllers/leadController');

// Routes
app.get('/', (req, res) => {
  res.send('AI Lead Management & Follow-Up Automation System Backend is running!');
});

// Lead routes
app.get('/api/leads', leadController.getLeads);
app.post('/api/leads', leadController.createLead);
app.get('/api/leads/:id', leadController.getLeadById);
app.put('/api/leads/:id', leadController.updateLead);
app.delete('/api/leads/:id', leadController.deleteLead);
app.post('/api/leads/:id/followup', leadController.generateFollowUp);

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

module.exports = app;