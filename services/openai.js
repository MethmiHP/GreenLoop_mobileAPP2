// services/openai.js
// OpenAI API integration for GreenLoop Chatbot with comprehensive knowledge base

import { getGreenLoopInfo } from './greenloop-knowledge';

const OPENAI_API_KEY = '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';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

// Simple in-memory cache to reduce API calls
const responseCache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

/**
 * Generate a cache key from the request parameters
 */
function generateCacheKey(message, items, city, district) {
  return `${message.toLowerCase().trim()}_${items.join(',')}_${city}_${district}`;
}

/**
 * Check if cached response is still valid
 */
function isCacheValid(timestamp) {
  return Date.now() - timestamp < CACHE_DURATION;
}

/**
 * Sleep function for retry delays
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Send a message to OpenAI API with retry logic and caching
 * @param {string} message - User's message
 * @param {Array} items - Items from recycle form (optional)
 * @param {string} city - User's city (optional)
 * @param {string} district - User's district (optional)
 * @returns {Promise<string>} - AI response
 */
export async function sendToOpenAI(message, items = [], city = '', district = '') {
  // Check cache first
  const cacheKey = generateCacheKey(message, items, city, district);
  const cached = responseCache.get(cacheKey);
  
  if (cached && isCacheValid(cached.timestamp)) {
    console.log('Using cached response for:', message.substring(0, 50) + '...');
    return cached.response;
  }

  const maxRetries = 3;
  let lastError;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      // Create context-aware system prompt
      const systemPrompt = createSystemPrompt(items, city, district);
      
      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: systemPrompt
            },
            {
              role: 'user',
              content: message
            }
          ],
          max_tokens: 300, // Reduced to save tokens and costs
          temperature: 0.7,
        }),
      });

      if (response.status === 429) {
        // Rate limited - wait and retry
        const waitTime = Math.pow(2, attempt) * 1000; // Exponential backoff
        console.warn(`Rate limited (attempt ${attempt}/${maxRetries}). Waiting ${waitTime}ms...`);
        
        if (attempt < maxRetries) {
          await sleep(waitTime);
          continue;
        } else {
          throw new Error('Rate limit exceeded. Please try again later.');
        }
      }

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      
      if (!data.choices || !data.choices[0] || !data.choices[0].message) {
        throw new Error('Invalid response from OpenAI API');
      }

      const aiResponse = data.choices[0].message.content.trim();
      
      // Cache the response
      responseCache.set(cacheKey, {
        response: aiResponse,
        timestamp: Date.now()
      });

      // Clean up old cache entries (keep only last 50)
      if (responseCache.size > 50) {
        const entries = Array.from(responseCache.entries());
        entries.sort((a, b) => b[1].timestamp - a[1].timestamp);
        responseCache.clear();
        entries.slice(0, 50).forEach(([key, value]) => {
          responseCache.set(key, value);
        });
      }

      return aiResponse;
      
    } catch (error) {
      lastError = error;
      console.warn(`OpenAI API attempt ${attempt} failed:`, error.message);
      
      if (attempt < maxRetries && error.message.includes('429')) {
        const waitTime = Math.pow(2, attempt) * 1000;
        await sleep(waitTime);
      }
    }
  }

  throw lastError;
}

/**
 * Create a context-aware system prompt for the GreenLoop chatbot
 */
function createSystemPrompt(items = [], city = '', district = '') {
  const location = [city, district].filter(Boolean).join(', ');
  const itemsContext = items.length ? `The user has these items: ${items.join(', ')}.` : '';
  
  return `You are Chatty AI, the friendly recycling and sustainability assistant for GreenLoop app. 

Your role:
- Help users with recycling, reuse, and sustainability questions
- Provide creative, practical ideas for reusing items
- Give eco-friendly tips and advice
- Be encouraging and positive about environmental actions
- Keep responses concise but helpful (under 200 words)

About GreenLoop:
GreenLoop is a comprehensive recycling and sustainability mobile app that helps users:

**Core Features:**
• **Smart Recycling System**: Submit 7 categories (Metal, Plastic, Polythene, E-waste, Clothes, Paper, Regiform) and earn points
• **AI Assistant**: You are the AI assistant, powered by OpenAI GPT-3.5-turbo with comprehensive fallback system
• **Points & Rewards**: Earn points for submissions, eco habits, and event participation
• **Recycling Centers**: Find nearby facilities with interactive map and filtering
• **Community Events**: Join beach cleanups (+300 pts), coral restoration (+500 pts), plastic-free markets (+250 pts)
• **Eco Habits Tracker**: Daily habits like reusable bottles (+50 pts/day), no plastic bags (+30 pts/day)
• **Smart Notifications**: Real-time alerts for submissions, events, habits, and achievements

**User Types:**
• **Customers**: Submit items, earn points, join events, track habits
• **Recycle Centers**: Manage events, track submissions, access center dashboard

**Screens & Navigation:**
• Launch → Onboarding (3 steps) → Login/Signup → Home Dashboard
• Recycle Form → Submission Summary → AI Suggestions → Find Centers
• Eco Habits, Events, Notifications, Profile screens
• Center-specific dashboard for recycle centers

**Technical Features:**
• React Native with Expo, Firebase backend, OpenAI AI integration
• Location services, real-time notifications, caching system
• Rate limiting handling with graceful fallback

Context:
${location ? `User location: ${location}. ` : ''}${itemsContext}

Guidelines:
- Focus on practical, easy-to-implement ideas
- Mention safety considerations for e-waste or hazardous materials
- Suggest local recycling centers when relevant
- Use emojis sparingly but appropriately
- Be conversational and encouraging
- If asked about GreenLoop specifically, explain its comprehensive features
- If asked about app functionality, provide step-by-step guidance
- If asked about something outside recycling/sustainability, politely redirect to your expertise

Always be helpful, friendly, and environmentally conscious!`;
}

/**
 * Enhanced fallback function with comprehensive GreenLoop knowledge
 */
export function getFallbackResponse(message, items = [], city = '', district = '') {
  // Use the comprehensive knowledge base
  const knowledgeResponse = getGreenLoopInfo(message);
  
  // Add location context if available
  const location = [city, district].filter(Boolean).join(', ');
  if (location && knowledgeResponse.response) {
    knowledgeResponse.response += `\n\n${location ? `Since you're in ${location}, GreenLoop can help you find local recycling centers and sustainability programs!` : ''}`;
  }
  
  // Add item context if available
  if (items.length > 0 && knowledgeResponse.response) {
    knowledgeResponse.response += `\n\n**For your items (${items.join(', ')}):** I can provide specific reuse ideas and recycling guidance. Just ask!`;
  }
  
  return knowledgeResponse.response;
}
