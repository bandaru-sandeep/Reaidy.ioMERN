import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

let genAI;
if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here') {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    console.log("✅ Gemini API initialized (FREE)");
} else {
    console.warn("⚠️ GEMINI_API_KEY is not set. AI features will be disabled.");
    console.warn("⚠️ Get a free key from: https://aistudio.google.com/app/apikey");
}

export const getFinancialAdvice = async (transactions) => {
    if (!genAI) {
        throw new Error("Gemini API Key not configured. Get a free key from https://aistudio.google.com/app/apikey");
    }

    // Limit transactions to avoid token limits
    const limitedTransactions = transactions.slice(0, 30);
    
    const summary = limitedTransactions.map(t =>
        `${t.date.toISOString().split('T')[0]}: ${t.description} - ${t.amount} (${t.type}) - ${t.category}`
    ).join('\n');

    const prompt = `
    Analyze the following financial transactions and provide:
    1. A brief summary of spending habits.
    2. Suggest a budget for the top 2 expense categories.
    3. One saving tip based on the data.
    4. Use Indian Rupees (₹) for all currency values.
    
    Data:
    ${summary}
    `;

    try {
        console.log("📊 Generating financial insights using Gemini (FREE)...");
        
        // Use the working model name from our successful test
        const model = genAI.getGenerativeModel({ 
            model: "gemini-2.5-flash",
            generationConfig: {
                maxOutputTokens: 8000,
                temperature: 0.7,
            }
        });
        
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        console.log("✅ Insights generated successfully");
        return text;
    } catch (error) {
        console.error("❌ Gemini API Error:", error.message);
        
        // More specific error messages
        if (error.message?.includes('API_KEY_INVALID')) {
            throw new Error("Invalid Gemini API Key. Please check your .env file.");
        } else if (error.message?.includes('QUOTA_EXCEEDED')) {
            throw new Error("API quota exceeded. Please try again later.");
        } else if (error.message?.includes('404')) {
            throw new Error("Model not found. Please ensure the API is enabled.");
        } else {
            throw new Error("Failed to generate insights: " + error.message);
        }
    }
};
