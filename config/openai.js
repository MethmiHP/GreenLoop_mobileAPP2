// config/openai.js
// OpenAI API configuration and settings

export const OPENAI_CONFIG = {
  // API Settings
  API_KEY: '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',
  API_URL: 'https://api.openai.com/v1/chat/completions',
  
  // Model Settings
  MODEL: 'gpt-3.5-turbo',
  MAX_TOKENS: 300, // Reduced to save costs and avoid rate limits
  TEMPERATURE: 0.7,
  
  // Rate Limiting Settings
  MAX_RETRIES: 3,
  RETRY_DELAY_BASE: 1000, // Base delay in milliseconds
  
  // Caching Settings
  CACHE_DURATION: 5 * 60 * 1000, // 5 minutes
  MAX_CACHE_SIZE: 50,
  
  // Fallback Settings
  ENABLE_FALLBACK: true,
  FALLBACK_MESSAGE: '*Note: AI responses are temporarily limited. This is a smart fallback response!*'
};

// Rate limiting information for users
export const RATE_LIMIT_INFO = {
  FREE_TIER: {
    requests_per_minute: 3,
    requests_per_day: 200,
    description: 'Free tier has limited requests per minute'
  },
  PAID_TIER: {
    requests_per_minute: 60,
    requests_per_day: 'unlimited',
    description: 'Paid tier has higher limits'
  }
};

// Tips for reducing API usage
export const API_OPTIMIZATION_TIPS = [
  'Use shorter, more specific questions',
  'Ask one question at a time',
  'Use the quick action buttons for common queries',
  'The app caches responses for 5 minutes',
  'Fallback responses are always available'
];
