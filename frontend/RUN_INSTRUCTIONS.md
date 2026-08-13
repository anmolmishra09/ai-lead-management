# How to Run the AI Lead Management Dashboard

## Prerequisites
- Node.js 16+ or 18+
- npm or yarn package manager

## Backend Setup

### 1. Install Dependencies
```bash
cd /path/to/ai-lead-management/backend
npm install
```

### 2. Configure Environment
Copy the example environment file and configure it:
```bash
cp .env.example .env
```
Edit `.env` and add your actual values:
- `GOOGLE_CLIENT_ID`: Your Google OAuth client ID
- `GOOGLE_CLIENT_SECRET`: Your Google OAuth client secret
- `GOOGLE_REFRESH_TOKEN`: Your Google OAuth refresh token
- `GOOGLE_SHEET_ID`: Your Google Sheet ID for lead storage
- `OPENAI_API_KEY` or `GOOGLE_API_KEY`: API key for AI lead qualification

### 3. Start the Backend
```bash
# Development mode (with auto-restart)
npm run dev

# Or production mode
npm start
```
The backend will run on http://localhost:5000

## Frontend Setup

### 1. Install Dependencies
```bash
cd /path/to/ai-lead-management/frontend
npm install
```

### 2. Start the Frontend
```bash
npm run dev
```
The frontend will run on http://localhost:5173

## Application Access
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- The frontend is configured to proxy API requests to the backend via Vite's proxy settings

## Features
- Lead capture form with validation
- Dashboard with key metrics
- Searchable and filterable lead table
- Lead detail view with AI analysis
- Follow-up management system
- Analytics and insights
- Settings configuration
- Mock AI lead qualification (ready for real API integration)
- Mock integrations with n8n, Google Sheets, and Gmail

## Notes
- The backend provides mock implementations for Google Sheets, AI services, and Gmail
- To use real services, replace the mock implementations in the backend services folder with actual API calls
- Environment variables must be configured for the backend to work properly
- The frontend uses Vite with React 19 and React Router 6
- State management is handled via React Context API