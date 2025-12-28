import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey || apiKey === 'YOUR_NEW_API_KEY_HERE') {
    console.error('❌ No valid API key found in .env file');
    process.exit(1);
}

console.log('🔍 Checking what models are available with your API key...\n');
console.log(`Key: ${apiKey.substring(0, 10)}...\n`);

async function listModels() {
    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        
        // Try to list models using the SDK
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
        );
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('❌ Failed to list models');
            console.error('Status:', response.status, response.statusText);
            console.error('Error:', errorText);
            
            if (response.status === 403) {
                console.error('\n🔧 ERROR: Generative Language API is NOT ENABLED');
                console.error('\n📋 STEPS TO FIX:');
                console.error('1. Go to: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com');
                console.error('2. Make sure you\'re signed in with the same Google account');
                console.error('3. Select the correct project at the top of the page');
                console.error('4. Click the blue "ENABLE" button');
                console.error('5. Wait 1-2 minutes, then run this script again');
            }
            return;
        }
        
        const data = await response.json();
        
        if (data.models && data.models.length > 0) {
            console.log('✅ API is working! Available models:\n');
            data.models.forEach(model => {
                console.log(`  ✓ ${model.name.replace('models/', '')}`);
                if (model.displayName) console.log(`    Display: ${model.displayName}`);
                if (model.description) console.log(`    Desc: ${model.description.substring(0, 60)}...`);
                console.log('');
            });
            
            // Test the first available model
            console.log('\n🧪 Testing first available model...');
            const firstModelName = data.models[0].name.replace('models/', '');
            const model = genAI.getGenerativeModel({ model: firstModelName });
            const result = await model.generateContent('Say "Hello, API is working!"');
            const response = await result.response;
            console.log('✅ Response:', response.text());
            console.log('\n✅✅✅ SUCCESS! Your API key is fully working! ✅✅✅');
        } else {
            console.log('⚠️ No models found. API might not be enabled.');
        }
        
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.error('\n🔧 This usually means the API is not enabled.');
    }
}

listModels();
