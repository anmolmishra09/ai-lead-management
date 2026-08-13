const { GoogleGenerativeAI } = require('@google/generative-ai');
const OpenAI = require('openai');

let geminiModel;
let openai;

// Initialize Gemini if API key is set
if (process.env.GOOGLE_API_KEY) {
  const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
  geminiModel = genAI.getGenerativeModel({ model: 'gemini-pro' });
}

// Initialize OpenAI if API key is set
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

/**
 * Generate content using either Gemini or OpenAI
 * @param {string} prompt - The prompt to send to the AI
 * @param {string} provider - Optional: 'gemini' or 'openai'. If not provided, uses whichever is available.
 * @returns {Promise<string>} - The generated text
 */
async function generateContent(prompt, provider) {
  // Determine which provider to use
  const useGemini = provider === 'gemini' || (provider !== 'openai' && geminiModel);
  const useOpenAI = provider === 'openai' || (provider !== 'gemini' && openai);

  if (useGemini && geminiModel) {
    try {
      const result = await geminiModel.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini API error:', error);
      throw error;
    }
  }

  if (useOpenAI && openai) {
    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
      });
      return completion.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API error:', error);
      throw error;
    }
  }

  throw new Error('No AI provider available. Please set GOOGLE_API_KEY or OPENAI_API_KEY in environment variables.');
}

/**
 * Validate and classify a lead
 * @param {Object} lead - The lead object
 * @returns {Promise<Object>} - Validation result, classification, and score
 */
async function validateAndClassifyLead(lead) {
  const prompt = `
    You are an AI assistant for lead management. Analyze the following lead information:
    ${JSON.stringify(lead, null, 2)}

    Tasks:
    1. Validate the lead: Check if the information is complete and reasonable (e.g., email format, phone number).
    2. Classify the lead into one of these categories: 'Hot', 'Warm', 'Cold', or 'Invalid'.
    3. Assign a lead score from 0 to 100, where 100 is the highest quality lead.

    Respond in JSON format with the following structure:
    {
      "isValid": boolean,
      "category": "Hot" | "Warm" | "Cold" | "Invalid",
      "score": number (0-100),
      "reason": "string explaining the validation and classification"
    }
  `;

  try {
    const response = await generateContent(prompt);
    // Extract JSON from the response
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    } else {
      throw new Error('AI response did not contain valid JSON');
    }
  } catch (error) {
    console.error('Error in validateAndClassifyLead:', error);
    throw error;
  }
}

/**
 * Generate a personalized follow-up email for a lead
 * @param {Object} lead - The lead object
 * @param {string} category - The lead category (Hot, Warm, Cold)
 * @returns {Promise<string>} - Generated email content
 */
async function generateFollowUpEmail(lead, category) {
  const prompt = `
    You are a professional sales assistant. Generate a personalized follow-up email for the following lead:
    ${JSON.stringify(lead, null, 2)}

    Lead Category: ${category}

    The email should be:
    - Professional and friendly
    - Tailored to the lead's category and interests
    - Include a clear call-to-action
    - Not too long (around 150-200 words)

    Generate only the email body (no subject line).
  `;

  try {
    return await generateContent(prompt);
  } catch (error) {
    console.error('Error in generateFollowUpEmail:', error);
    throw error;
  }
}

module.exports = {
  generateContent,
  validateAndClassifyLead,
  generateFollowUpEmail
};