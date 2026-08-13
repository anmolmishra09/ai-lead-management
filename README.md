# 🤖 AI Lead Management & Follow-Up Automation System

An AI-powered full-stack lead management system that helps businesses **capture, validate, classify, score, store, and follow up with leads automatically**.

The system combines **React, Node.js, AI APIs, Google Sheets, Gmail, REST APIs, Webhooks, and n8n** to reduce repetitive lead-management work and help sales teams respond to potential customers more efficiently.

---

## 📌 What Is This Project?

Businesses generate leads from different sources such as forms, advertisements, websites, APIs, and other marketing channels.

The problem is that manually managing every lead can become:

* Time-consuming
* Repetitive
* Difficult to scale
* Prone to missed follow-ups
* Inconsistent when prioritizing leads

This project automates a large part of the lead lifecycle.

### Traditional Process

```text
Lead Generated
      ↓
Salesperson Checks Lead
      ↓
Manually Evaluates Lead
      ↓
Stores Lead in Spreadsheet
      ↓
Contacts Customer
      ↓
Remembers Follow-Up
      ↓
Updates Lead Status
```

### Automated Process

```text
Lead Generated
      ↓
Webhook / REST API
      ↓
Node.js Backend
      ↓
AI Validation & Classification
      ↓
Lead Scoring
      ↓
Google Sheets / Lead Storage
      ↓
Sales/Admin Notification
      ↓
Personalized Follow-Up
      ↓
Lead Status Updated
```

---

# 🎯 Purpose of the Project

The main purpose is to **automate repetitive lead-management tasks** so that sales teams can spend more time talking to customers and less time manually managing lead records.

The system can:

* Receive leads through APIs or webhooks
* Validate incoming lead information
* Classify leads using AI
* Assign lead scores
* Store lead information
* Notify the sales/admin team
* Generate personalized follow-up messages
* Send follow-up emails
* Automate follow-up workflows
* Track the lead lifecycle

---

# 🏢 Who Can Benefit From This?

This system can be useful for businesses that regularly receive online leads.

### Potential Users

* 🏠 Real-estate companies
* 🎓 Education and coaching businesses
* 🚗 Automobile dealerships
* 💻 Software/SaaS companies
* 🛍️ E-commerce businesses
* 🏥 Service-based businesses
* 📣 Digital marketing agencies
* 💼 Sales teams
* 🚀 Startups

### Example

Suppose a real-estate company receives:

```text
Name: Rahul
Location: Lucknow
Requirement: 3BHK
Budget: ₹70 Lakhs
Timeline: 2 Months
```

The AI can analyze the available information and produce:

```text
Lead Score: 90/100
Category: Hot Lead
Requirement: 3BHK
Budget: ₹70 Lakhs
Priority: High
Recommended Action: Contact Soon
```

The sales team can then prioritize the highest-value prospects.

---

# ⭐ Key Features

## 1. Lead Capture

The system can receive leads through:

* REST APIs
* Webhooks
* External automation platforms
* n8n workflows

---

## 2. AI Lead Validation

The AI analyzes incoming lead information and helps determine whether the provided information is usable and relevant.

---

## 3. AI Lead Classification

Leads can be categorized according to their potential value.

Example:

```text
🔥 Hot Lead
🟡 Warm Lead
🔵 Cold Lead
```

---

## 4. Lead Scoring

The system assigns scores to help the sales team prioritize leads.

Example:

```text
Lead A → 92/100 → High Priority
Lead B → 68/100 → Medium Priority
Lead C → 35/100 → Low Priority
```

---

## 5. Google Sheets Integration

Lead information can be stored in Google Sheets, providing a simple way for teams to view and manage lead records.

---

## 6. Gmail Integration

The system can notify the sales/admin team and generate or send follow-up emails through Gmail.

---

## 7. AI-Generated Follow-Ups

Instead of sending the same message to every customer, AI can generate personalized follow-up content based on the available lead information.

```text
Lead Information
      ↓
AI Analysis
      ↓
Personalized Message
      ↓
Follow-Up Email
```

---

## 8. Automated Follow-Up

If a lead does not respond, a follow-up workflow can be triggered according to predefined conditions.

Example:

```text
Day 0 → Initial Contact
   ↓
No Response
   ↓
Day 2 → Follow-Up
   ↓
No Response
   ↓
Day 5 → Second Follow-Up
```

The exact follow-up schedule can be customized according to the business workflow.

---

# 🔄 How the System Works

```text
                 ┌─────────────────┐
                 │   Lead Source   │
                 │ Forms / API /   │
                 │ Webhooks / n8n  │
                 └────────┬────────┘
                          ↓
                 ┌─────────────────┐
                 │ Node.js Backend │
                 └────────┬────────┘
                          ↓
                 ┌─────────────────┐
                 │   AI Service    │
                 │ Gemini / OpenAI │
                 └────────┬────────┘
                          ↓
                 ┌─────────────────┐
                 │ Lead Validation │
                 │ Classification  │
                 │ & Scoring       │
                 └────────┬────────┘
                          ↓
                 ┌─────────────────┐
                 │ Google Sheets   │
                 │ Lead Storage     │
                 └────────┬────────┘
                          ↓
                 ┌─────────────────┐
                 │ Sales/Admin     │
                 │ Notification    │
                 └────────┬────────┘
                          ↓
                 ┌─────────────────┐
                 │ Follow-Up       │
                 │ Generation      │
                 └────────┬────────┘
                          ↓
                 ┌─────────────────┐
                 │ Gmail / n8n     │
                 └─────────────────┘
```

---

# 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* JavaScript

### Backend

* Node.js
* Express.js
* REST APIs

### AI

* OpenAI API
* Google Gemini API

### Automation

* n8n
* Webhooks

### Google Services

* Google Sheets API
* Gmail API

### Development Tools

* npm
* Git
* GitHub
* Postman

---

# 📂 Project Structure

```text
ai-lead-management/
│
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
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   ├── package.json
│   └── ...
│
├── README.md
└── ...
```

---

# ⚙️ Setup

## Prerequisites

Make sure you have:

* Node.js v14 or higher
* npm or yarn
* Google Cloud account
* Google Sheets API access
* Gmail API access
* Gemini API key or OpenAI API key

---

## Backend Setup

Navigate to the backend directory:

```bash
cd ai-lead-management/backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=5000

GOOGLE_CLIENT_ID=<your_google_client_id>
GOOGLE_CLIENT_SECRET=<your_google_client_secret>
GOOGLE_REFRESH_TOKEN=<your_google_refresh_token>
GOOGLE_SHEET_ID=<your_google_sheet_id>

# Use OpenAI
OPENAI_API_KEY=<your_openai_api_key>

# OR use Gemini
# GOOGLE_API_KEY=<your_google_api_key>
```

For Google authentication, you can use OAuth or a service account. The variables above represent the OAuth configuration.

Start the backend:

```bash
npm run dev
```

---

# 💻 Frontend Setup

Navigate to the frontend:

```bash
cd ../frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

The frontend communicates with the backend running on:

```text
http://localhost:5000
```

---

# 🔌 API Endpoints

### Health Check

```http
GET /
```

Returns the backend health/status information.

### Get All Leads

```http
GET /api/leads
```

Returns the available leads.

### Create a Lead

```http
POST /api/leads
```

Receives a new lead and triggers AI validation/classification.

### Get a Lead

```http
GET /api/leads/:id
```

Returns a specific lead.

### Update a Lead

```http
PUT /api/leads/:id
```

Updates lead information.

### Delete a Lead

```http
DELETE /api/leads/:id
```

Marks/removes a lead according to the backend implementation.

### Generate Follow-Up

```http
POST /api/leads/:id/followup
```

Generates a follow-up email for a lead.

### Generate and Send Follow-Up

```http
POST /api/leads/:id/followup?sendEmail=true
```

Generates and sends the follow-up email through Gmail.

---

# 🔐 Google API Setup

To use Google Sheets and Gmail integration:

1. Create a project in Google Cloud Console.
2. Enable **Google Sheets API**.
3. Enable **Gmail API**.
4. Configure OAuth 2.0 credentials or a service account.
5. If using OAuth, obtain a refresh token.
6. Create a Google Sheet for lead storage.
7. Make sure the authenticated account/service account has the required access.
8. Copy the spreadsheet ID into `GOOGLE_SHEET_ID`.

---

# 🤖 AI Integration

The system supports:

* Google Gemini
* OpenAI

Configure the required environment variable.

### OpenAI

```env
OPENAI_API_KEY=<your_openai_api_key>
```

### Gemini

```env
GOOGLE_API_KEY=<your_google_api_key>
```

The backend can select the available AI provider based on the configured environment variables.

---

# 🔗 n8n Integration

n8n can be used as an **optional workflow automation layer**.

A basic workflow can look like:

```text
Lead Source
    ↓
n8n Webhook
    ↓
HTTP Request
    ↓
POST /api/leads
    ↓
AI Processing
    ↓
Lead Stored
    ↓
Follow-Up Workflow
```

### Example n8n Workflow

1. Webhook receives a lead.
2. HTTP Request node sends the lead to `/api/leads`.
3. Backend validates and processes the lead.
4. AI classifies and scores the lead.
5. Lead is stored.
6. n8n can optionally trigger follow-up workflows after a delay.

---

# 📊 Lead Lifecycle

```text
NEW
 ↓
VALIDATED
 ↓
AI CLASSIFIED
 ↓
SCORED
 ↓
CONTACTED
 ↓
FOLLOW-UP
 ↓
┌───────────────┐
│               │
↓               ↓
RESPONDED    NO RESPONSE
│               │
↓               ↓
INTERESTED   FOLLOW-UP
│               │
↓               ↓
CONVERTED    CLOSED/LOST
```

---

# ✅ Advantages / Pros

### 1. Reduces Manual Work

Automates repetitive lead-management operations.

### 2. Faster Lead Processing

Incoming leads can be processed without waiting for manual review.

### 3. Better Lead Prioritization

AI-based scoring helps sales teams identify leads that may require faster attention.

### 4. Personalized Communication

AI can generate follow-up messages based on lead information.

### 5. Fewer Missed Follow-Ups

Automated workflows can help ensure that leads are not forgotten.

### 6. Easy Integration

The system supports APIs, webhooks, Google services, AI APIs, and n8n.

### 7. Extensible Architecture

The separated frontend/backend architecture makes it easier to add additional integrations and features.

---

# ⚠️ Disadvantages / Limitations

### 1. AI Accuracy

AI-generated classifications and scores are not guaranteed to be correct.

AI should be treated as an **assistive decision-making tool**, not an absolute source of truth.

### 2. Third-Party Dependencies

The system depends on services such as:

* OpenAI/Gemini
* Google Sheets
* Gmail
* n8n

Service outages or API changes can affect functionality.

### 3. API Costs

AI APIs and external services may introduce costs as usage increases.

### 4. Data Privacy

Lead data may contain personal or business-sensitive information.

A production implementation should include appropriate:

* Authentication
* Authorization
* Encryption
* Access control
* Secure environment variables
* Data-retention policies

### 5. Automated Follow-Up Risks

Poorly configured automation can result in excessive or unwanted messages.

### 6. Google Sheets Scalability

Google Sheets is convenient for prototypes and smaller operations, but high-volume production systems may benefit from a dedicated database or CRM.

---

# 👍 Positive Business Impact

| Area            | Positive Impact            |
| --------------- | -------------------------- |
| Lead Processing | Faster processing          |
| Sales           | Better lead prioritization |
| Follow-Up       | Fewer missed follow-ups    |
| Productivity    | Less repetitive work       |
| Communication   | Personalized messages      |
| Management      | Better lead visibility     |
| Automation      | Reduced manual operations  |

### Core Business Value

> **Capture more leads → process them faster → prioritize better → follow up consistently.**

---

# 👎 Potential Negative Impact

Automation should be implemented responsibly.

Possible risks include:

* Incorrect AI classification
* Incorrect lead scoring
* Unwanted automated communication
* Dependence on third-party services
* Increased API costs
* Privacy and security risks
* Poor customer experience from excessive follow-ups

For important sales decisions, **human oversight should remain available**.

---

# 🔐 Security Considerations

Never commit API keys, OAuth credentials, refresh tokens, or other secrets to GitHub.

Use environment variables:

```env
OPENAI_API_KEY=your_key
GOOGLE_API_KEY=your_key
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_REFRESH_TOKEN=your_refresh_token
GOOGLE_SHEET_ID=your_sheet_id
```

Make sure `.env` is included in `.gitignore`.

---

# 🚀 Future Improvements

Potential future improvements include:

* [ ] PostgreSQL/MongoDB-based lead storage
* [ ] Admin authentication
* [ ] Role-based access control
* [ ] Lead analytics dashboard
* [ ] Lead conversion reports
* [ ] WhatsApp integration
* [ ] CRM integrations
* [ ] Meta Lead Ads integration
* [ ] Advanced AI lead scoring
* [ ] Conversation analysis
* [ ] Follow-up scheduling dashboard
* [ ] Email open/reply tracking
* [ ] AI-generated sales recommendations
* [ ] Docker deployment
* [ ] Cloud deployment
* [ ] Automated testing
* [ ] Production monitoring

---

# 💡 Why I Built This Project

I built this project to demonstrate how **AI and workflow automation can be combined with a full-stack web application to solve a practical business problem**.

Rather than using AI only for text generation, the project uses AI as part of a larger business workflow:

```text
AI
 +
Backend APIs
 +
Data Management
 +
Email
 +
Automation
 +
Business Logic
```

This makes the project closer to a real-world **AI automation system** rather than a simple AI demonstration.

---

# 🎓 What This Project Demonstrates

This project demonstrates practical experience with:

* Full-stack development
* React.js
* Node.js
* Express.js
* REST API development
* AI API integration
* Prompt-based AI workflows
* Lead scoring and classification
* Google API integration
* Gmail automation
* Webhooks
* n8n workflow automation
* Environment configuration
* Business process automation
* Frontend/backend integration

---

# 📌 Project Status

**Status: Active Development**

The project currently provides the core lead-management, AI-processing, Google integration, follow-up, and optional n8n workflow functionality.

Additional production-level features can be added as the project evolves.

---

# 🤝 Contributing

Contributions, issues, and feature requests are welcome.

Feel free to open an issue or submit a pull request.

---

# 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Anmol Mishra**

Built as a practical **AI automation + full-stack development project**.
