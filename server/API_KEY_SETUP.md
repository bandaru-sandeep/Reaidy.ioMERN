# 🔑 How to Fix the Gemini API Key Issue

## Problem
Your current API key is not working because the Generative Language API is not enabled or the key is invalid.

## Solution: Get a New API Key

### Step 1: Visit Google AI Studio
Go to: **https://aistudio.google.com/app/apikey**

### Step 2: Create API Key
1. Sign in with your Google account
2. Click **"Create API Key"** button
3. Choose either:
   - **Create API key in new project** (recommended for beginners)
   - Or select an existing Google Cloud project

### Step 3: Copy Your New Key
1. Copy the generated API key (it will look like: `AIzaSy...`)
2. Keep this key secure - don't share it publicly!

### Step 4: Update .env File
1. Open the `server/.env` file
2. Replace `YOUR_NEW_API_KEY_HERE` with your new key:
   ```env
   GEMINI_API_KEY=AIzaSyYourNewKeyHere
   ```

### Step 5: Restart Your Server
1. Stop the current server (Ctrl+C in terminal)
2. Start it again:
   ```bash
   npm start
   ```

### Step 6: Test the API Key
Run the test script:
```bash
node test_gemini.js
```

You should see:
```
--- SUCCESS! ---
Response from Gemini: [AI response]
✅ Your API key is working correctly!
```

## Notes
- The Gemini API is **FREE** with generous quotas
- No credit card required for basic usage
- The key works immediately after creation
- If you still have issues, try creating a new key in a fresh project

## Troubleshooting
If the test still fails:
1. Make sure you're signed into the correct Google account
2. Try creating a new API key in a new project
3. Wait 1-2 minutes after creating the key
4. Check that there are no extra spaces in your .env file
