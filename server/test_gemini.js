import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

console.log('--- Testing Gemini API Key ---');

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.error('ERROR: GEMINI_API_KEY is not set in .env file.');
    process.exit(1);
}

console.log(`Key found: ${apiKey.substring(0, 10)}...`);

async function testKey() {
    const genAI = new GoogleGenerativeAI(apiKey);
    const modelNames = ['gemini-2.5-flash', 'gemini-flash-latest', 'gemini-2.5-pro'];
    
    console.log('Trying different models...\n');
    
    for (const modelName of modelNames) {
        try {
            console.log(`Testing model: ${modelName}...`);
            const model = genAI.getGenerativeModel({ model: modelName });

            const prompt = "Say hello in one sentence.";
            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            console.log('--- SUCCESS! ---');
            console.log(`✅ Model "${modelName}" is working!`);
            console.log('Response from Gemini:', text);
            console.log('\n✅✅✅ Your API key is working correctly! ✅✅✅\n');
            return; // Exit on success
        } catch (error) {
            console.error(`❌ Model "${modelName}" failed:`, error.message.split('\n')[0]);
            
            if (error.message.includes('404')) {
                console.error('   → API not enabled or model not available\n');
            } else if (error.message.includes('403')) {
                console.error('   → Permission denied\n');
            } else if (error.message.includes('API_KEY_INVALID')) {
                console.error('   → Invalid API key\n');
                break; // No point trying other models if key is invalid
            } else {
                console.error('   → Unknown error\n');
            }
        }
    }
    
    // All models failed
    console.error('\n❌❌❌ ALL MODELS FAILED ❌❌❌');
    console.error('\n🔧 SOLUTION:');
    console.error('1. Enable the Generative Language API:');
    console.error('   https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com');
    console.error('2. Or create a NEW API key in a NEW project:');
    console.error('   https://aistudio.google.com/app/apikey');
    console.error('   → Choose "Create API key in new project"');
}

testKey();
