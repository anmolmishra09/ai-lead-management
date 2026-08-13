# Setup Guide for AI Lead Management Dashboard

## Prerequisites

- Node.js 16+ or 18+
- npm or yarn package manager
- Git version control system

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ai-lead-management/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your actual values:
   - `VITE_N8N_WEBHOOK_URL`: Your n8n webhook URL for lead capture
   - `VITE_GEMINI_API_KEY` or `VITE_OPENAI_API_KEY`: For AI lead qualification
   - `VITE_GOOGLE_SHEET_ID`: Google Sheet ID for lead storage
   - `VITE_GMAIL_EMAIL`: Gmail address for sending emails

## Available Scripts

In the project directory, you can run:

### `npm run dev`
Runs the app in development mode.
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.
The page will reload when you make changes.
You may also see any lint errors in the console.

### `npm run build`
Builds the app for production to the `dist` folder.
It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run preview`
Locally preview the production build.

### `npm run lint`
Run the linter to check for code quality issues.

## Environment Variables

The following environment variables are available:

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_N8N_WEBHOOK_URL` | URL for n8n webhook to receive leads | `https://your-n8n-instance.com/webhook/lead-capture` |
| `VITE_GEMINI_API_KEY` | Google Gemini API key for AI lead qualification | `AIzaSyYourActualKeyHere` |
| `VITE_OPENAI_API_KEY` | OpenAI API key for AI lead qualification (alternative to Gemini) | `sk-your-actual-key-here` |
| `VITE_GOOGLE_SHEET_ID` | Google Sheet ID for storing leads | `1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms` |
| `VITE_GMAIL_EMAIL` | Gmail address for sending emails | `your-email@gmail.com` |

**Note**: All environment variables must be prefixed with `VITE_` to be exposed to the Vite-built React application.

## Project Structure

```
src/
├── assets/               # Static assets (images, icons, etc.)
├── components/           # Reusable UI components
│   ├── layout/           # Layout components (Header, Sidebar, etc.)
│   ├── ui/               # Base UI components (Button, Input, etc.)
│   ├── data/             # Data display components (Table, Cards, etc.)
│   ├── forms/            # Form-specific components
│   └── ai/               # AI-related components
├── contexts/             # React Context providers (Auth, Lead, etc.)
├── pages/                # Page components (Dashboard, Leads, etc.)
├── services/             # Service wrappers for external APIs
├── hooks/                # Custom React hooks
├── utils/                # Utility functions and helpers
├── styles/               # CSS styles and theme variables
├── App.jsx               # Main application component with routing
��── main.jsx              # Application entry point
```

## Features Implemented

### Core Functionality
- �� Responsive layout with sidebar navigation
- �� Multi-page routing with React Router 6
- �� Professional lead capture form with validation
- �� Dashboard with key metrics cards
- �� Searchable and filterable lead table
- �� Lead detail view with AI analysis
- �� Follow-up management system
- �� Analytics section with insights
- �� Settings page for configuration

### UI Components
- �� Custom Button, Input, Select components
- �� Card components for statistics display
- �� Badge components for priority/status indicators
- �� Table component with sorting and loading states
- �� Modal component for dialogs
- �� Form components with validation

### State Management
- �� AuthContext for user authentication
- �� LeadContext for lead data management
- �� Custom hooks for encapsulated logic

### Services
- �� Extended API service with axios interceptors
- �� n8n service for webhook communication
- �� AI service for lead qualification (mock)
- �� Google Sheets service for data storage (mock)
- �� Email service for communications (mock)

### Utilities
- �� Date and currency formatting helpers
- �� Validation functions (email, phone)
- �� Lead scoring algorithm
- �� Constants for configuration
- �� Debounce and utility functions

## Design Principles

1. **Responsive Design**: Works on mobile, tablet, and desktop
2. **Accessibility**: Follows basic accessibility guidelines
3. **Modular Architecture**: Easy to maintain and extend
4. **Performance**: Efficient rendering and data fetching
5. **Security**: Input validation, no exposed secrets in frontend
6. **User Experience**: Clear feedback, loading states, error handling

## Next Steps / Future Enhancements

### Authentication
- Implement proper JWT-based authentication
- Add login/logout pages
- Implement role-based access control (admin/user)

### Real Integration
- Replace mock services with actual API integrations:
  - Connect to real n8n webhooks
  - Implement actual Google Sheets API calls
  - Integrate with Gemini or OpenAI APIs
  - Connect to Gmail API for email sending

### Enhanced Features
- Add real-time updates with WebSockets or polling
- Implement export functionality (CSV, Excel)
- Add advanced analytics with charting libraries
- Implement A/B testing for email templates
- Add lead assignment and team collaboration features
- Integrate with CRM systems (Salesforce, HubSpot, etc.)

### Performance Optimization
- Implement code splitting and lazy loading
- Add caching for frequently accessed data
- Optimize database queries (on backend)
- Add request deduplication

## Troubleshooting

### Common Issues

1. **Environment variables not loading**
   - Ensure variables are prefixed with `VITE_`
   - Restart the development server after changing `.env`
   - Check that `.env` is in the project root

2. **API connection issues**
   - Verify backend server is running
   - Check CORS configuration on backend
   - Confirm network connectivity
   - Check browser console for specific error messages

3. **Styling issues**
   - Clear browser cache
   - Check for CSS specificity conflicts
   - Verify class names match between JSX and CSS

## Support

For questions or issues, please refer to the project documentation or contact the development team.

---

**Built with React, Vite, and ������**