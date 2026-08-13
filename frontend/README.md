# AI Lead Management Dashboard

A modern responsive React dashboard for lead management with AI-powered qualification and automated follow-ups.

## Features

- **Lead Capture**: Professional lead submission form with validation
- **Admin Dashboard**: Overview of key metrics and statistics
- **Lead Management**: Searchable, filterable lead table with detailed views
- **AI Qualification**: Automatic lead scoring and prioritization using AI
- **Follow-Up Automation**: Automated email follow-up sequences
- **Analytics**: Insights on lead conversion and performance
- **Integrations**: Connects with n8n, Google Sheets, Gmail, and AI services
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Technology Stack

- **Frontend**: React 19, React Router 6, Material UI
- **State Management**: React Context API
- **Styling**: CSS with CSS Variables for theming
- **Form Handling**: Custom form components with validation
- **Data Visualization**: Recharts (planned)
- **HTTP Client**: Axios

## Project Structure

```
src/
├── components/
│   ├── layout/       # Layout components (Header, Sidebar, etc.)
│   ├── ui/           # Reusable UI components (Button, Input, etc.)
│   ├── data/         # Data display components (Table, Cards, etc.)
│   ├── forms/        # Form components
│   └── ai/           # AI-related components
├── contexts/         # React Context providers
├── pages/            # Page components
├── services/         # API service wrappers
├── hooks/            # Custom React hooks
├── utils/            # Utility functions
├── styles/           # CSS/styles
├── App.jsx           # Main app with routing
��── main.jsx          # Entry point
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Fill in your environment variables:
   - `N8N_WEBHOOK_URL`: Your n8n webhook URL for lead capture
   - `GEMINI_API_KEY` or `OPENAI_API_KEY`: For AI lead qualification
   - `GOOGLE_SHEET_ID`: Google Sheet ID for lead storage
   - `GMAIL_EMAIL`: Gmail address for sending emails

4. Start the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

See `.env.example` for required variables. Never commit your actual `.env` file.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Overview

### Lead Capture
- Professional form with validation
- Service selection dropdown
- Budget range selector
- Submit to n8n webhook for processing

### Dashboard
- Key metrics cards (Total Leads, Hot/Warm/Cold Leads, etc.)
- Responsive grid layout
- Visual indicators for lead temperatures

### Lead Management
- Search across multiple fields
- Filter by priority, status, service, date
- Sortable columns
- Detailed lead view with AI analysis
- Action buttons for follow-up and status updates

### AI Qualification
- Automatic lead scoring (0-10 scale)
- Priority classification (HOT/WARM/COLD)
- Intent and urgency analysis
- Recommended actions and suggested replies

### Follow-Up Automation
- Automated email sequences
- Tracking of communications
- Response detection to stop automation
- Configurable follow-up timing

### Analytics
- Conversion rate tracking
- Lead distribution by service and status
- Follow-up performance metrics
- Insights and recommendations

## Integration Points

### n8n Workflows
1. **Lead Intake & AI Qualification** (01 - Lead Intake & AI Qualification)
   - Webhook endpoint for lead capture
   - Data validation and normalization
   - Duplicate detection in Google Sheets
   - AI-powered lead analysis and scoring
   - Google Sheets storage
   - Priority-based routing

2. **Automated Lead Follow-Up** (02 - Automated Lead Follow-Up)
   - Daily schedule trigger
   - Google Sheets integration for lead retrieval
   - Follow-up filtering based on timing
   - AI-generated personalized follow-ups
   - Gmail integration for sending
   - Google Sheets update with communication history

## Design Principles

- **Responsive**: Works on all screen sizes
- **Accessible**: Follows WCAG guidelines
- **Modern UI**: Clean, professional appearance
- **Performance**: Efficient rendering and data fetching
- **Maintainable**: Modular component architecture
- **Secure**: Input validation, error handling, no exposed secrets

## Future Enhancements

- Authentication and role-based access control
- Real-time updates with WebSockets
- Advanced analytics with customizable reports
- Export functionality (CSV, PDF)
- A/B testing for email templates
- Advanced lead scoring models
- Integration with CRM systems (Salesforce, HubSpot)