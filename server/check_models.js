import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
    console.error('No API Key found.');
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

const modelsToTry = [
    "gemini-1.5-flash",
    "gemini-1.5-pro",
    "gemini-1.0-pro",
    "gemini-pro",
    "gemini-1.5-flash-latest",
    "gemini-1.5-pro-latest"
];

async function checkModels() {
    console.log(`Checking ${modelsToTry.length} models with API key: ${apiKey.substring(0, 8)}...`);
    
    for (const modelName of modelsToTry) {
        console.log(`\nTesting model: ${modelName}...`);
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Test.");
            const response = await result.response;
            console.log(`✅ SUCCESS! Model '${modelName}' is working.`);
            console.log(`Response: ${response.text()}`);
            return; // Exit after first success
        } catch (error) {
            console.log(`❌ Failed: ${error.message.split(']')[1] || error.message}`); // Simplified error
        }
    }

    console.log('\n❌ ALL MODELS FAILED.');
    console.log('Please check if "Generative Language API" is enabled in Google Cloud Console.');
}

checkModels();
