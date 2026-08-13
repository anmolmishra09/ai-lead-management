# AI Lead Management & Follow-Up Automation System

This system automates lead management using AI to validate, classify, score leads, and automate follow-ups.

## Features

- Receive leads via webhooks or API
- Validate and classify leads using AI (Gemini or OpenAI)
- Assign lead scores
- Store leads in Google Sheets
- Notify sales/admin team via email (Gmail)
- Generate personalized responses
- Automatically follow up with leads who have not responded

## Tech Stack

- **Frontend**: React.js (Vite)
- **Backend**: Node.js/Express.js
- **Integrations**: 
  - Google Sheets API
  - Gmail API
  - Gemini API or OpenAI API
  - n8n (for workflow automation - optional)
  - REST APIs / Webhooks

## Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google Cloud account with access to Google Sheets and Gmail API
- Gemini API key (from Google AI Studio) or OpenAI API key

### Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd ai-lead-management/backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `backend` directory with the following variables:
   ```env
   PORT=5000
   GOOGLE_CLIENT_ID=<your_google_client_id>
   GOOGLE_CLIENT_SECRET=<your_google_client_secret>
   GOOGLE_REFRESH_TOKEN=<your_google_refresh_token>
   GOOGLE_SHEET_ID=<your_google_sheet_id>
   # Uncomment one of the following based on which AI provider you want to use
   OPENAI_API_KEY=<your_openai_api_key>   # if using OpenAI
   # GOOGLE_API_KEY=<your_google_api_key>   # if using Gemini
   ```

   Note: For Google API authentication, you can use a service account or OAuth. The above is for OAuth. Alternatively, you can use a service account key file.

4. Start the backend server:
   ```bash
   npm run dev   # uses nodemon for development
   ```

### Frontend Setup

1. Navigate to the `frontend` directory:
   ```bash
   cd ../frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```

4. The frontend will be available at `http://localhost:5173` and will proxy API requests to `http://localhost:5000`.

## API Endpoints

### Backend

- `GET /` - Health check
- `GET /api/leads` - Get all leads
- `POST /api/leads` - Receive a new lead (triggers AI validation and classification)
- `GET /api/leads/:id` - Get a lead by ID
- `PUT /api/leads/:id` - Update a lead
- `DELETE /api/leads/:id` - Delete a lead (marks as deleted)
- `POST /api/leads/:id/followup` - Generate a follow-up email for a lead
- `POST /api/leads/:id/followup?sendEmail=true` - Generate and send a follow-up email via Gmail

## Google API Setup

To use Google Sheets and Gmail API, you need to set up a project in Google Cloud Console and enable the APIs.

1. Create a project in Google Cloud Console.
2. Enable Google Sheets API and Gmail API.
3. Set up OAuth 2.0 credentials or a service account.
4. For OAuth, you will need to get a refresh token. You can use the [Google OAuth 2.0 Playground](https://developers.google.com/oauthplayground) to get a refresh token.
5. Create a Google Sheet for storing leads. Share the sheet with the client email from your service account (if using service account) or ensure the OAuth user has access.
6. Note the spreadsheet ID from the URL of the Google Sheet.

## AI Integration

The system supports both Gemini and OpenAI APIs. You can choose which one to use by setting the appropriate environment variables in the backend.

- For OpenAI: Set `OPENAI_API_KEY`
- For Gemini: Set `GOOGLE_API_KEY` (this is the API key from Google AI Studio)

In the backend, you can switch between the two by checking which environment variable is set.

## n8n Integration (Optional)

If you want to use n8n for workflow automation, you can set up n8n to trigger webhooks to the backend or use the backend to call n8n workflows.

Example n8n workflow:
1. Webhook trigger to receive leads
2. HTTP Request node to POST to `/api/leads` endpoint
3. (Optional) HTTP Request node to trigger follow-up after a delay

## Project Structure

```
ai-lead-management/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── leadController.js
│   │   ├── services/
│   │   │   ├── aiService.js
│   │   │   ├── googleService.js
│   │   │   └── leadService.js
│   │   └── index.js
│   ├── .env
│   ├── package.json
│   └── ...
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   ├── package.json
│   └── ...
├── README.md
��── ...
```

## Contributing

Feel free to submit issues and pull requests.

## License

This project is licensed under the MIT License.