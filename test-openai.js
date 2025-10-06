// Test script for OpenAI API integration
// Run this to test if the API is working correctly

import { sendToOpenAI } from './services/openai';

async function testOpenAI() {
  console.log('Testing OpenAI API integration...');
  
  try {
    const response = await sendToOpenAI(
      'Hello! Can you give me 3 creative reuse ideas for plastic bottles?',
      ['plastic'],
      'Colombo',
      'Colombo'
    );
    
    console.log('✅ OpenAI API Response:');
    console.log(response);
    console.log('\n🎉 OpenAI API integration is working correctly!');
    
  } catch (error) {
    console.error('❌ OpenAI API Error:', error.message);
    console.log('\n🔧 This might be due to:');
    console.log('- Network connectivity issues');
    console.log('- API key problems');
    console.log('- Rate limiting');
    console.log('- The fallback system will be used instead');
  }
}

// Uncomment the line below to run the test
// testOpenAI();

export { testOpenAI };
