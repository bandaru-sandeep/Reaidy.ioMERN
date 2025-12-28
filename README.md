# AI Personal Finance Advisor

A MERN stack application for tracking personal finances with AI-powered insights.

## Features
- **Dashboard**: Visual overview of income vs. expenses.
- **Transactions**: Add, delete, and view transaction history.
- **CSV Upload**: Bulk import transactions from bank statements.
- **AI Advisor**: Get personalized financial advice and saving tips using OpenAI.
- **Secure Auth**: User registration and login with JWT.

## Prerequisites
- Node.js (v14+)
- MongoDB (running locally or URI)
- Git

## Setup

1. **Clone/Download** the repository.

2. **Backend Setup**:
   ```bash
   cd server
   npm install
   # Create a .env file based on .env.example
   # Add your MONGO_URI and OPENAI_API_KEY
   npm start
   ```

3. **Frontend Setup**:
   ```bash
   cd client
   npm install
   npm run dev
   ```

## Usage
1. Open the frontend (usually `http://localhost:5173`).
2. Register a new account.
3. Add transactions manually or upload the provided `sample_transactions.csv`.
4. Click "Generate New Insights" to see AI analysis.

## Technologies
- **Frontend**: React, Vite, Chart.js, Vanilla CSS
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **AI**: OpenAI API
