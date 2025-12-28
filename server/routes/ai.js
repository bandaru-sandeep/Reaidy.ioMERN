import express from 'express';
import { getFinancialAdvice } from '../services/aiService.js';
import Transaction from '../models/Transaction.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, async (req, res) => {
    try {
        // Fetch recent transactions for context (limit to last 50 for token optimization)
        const transactions = await Transaction.find({ user: req.user._id })
            .sort({ date: -1 })
            .limit(50);

        if (transactions.length === 0) {
            return res.status(400).json({ message: 'No transactions found to analyze' });
        }

        const advice = await getFinancialAdvice(transactions);
        res.json({ advice });
    } catch (error) {
        console.error("AI Service Error:", error);
        res.status(500).json({ 
            message: 'Failed to generate financial advice. Please try fewer transactions or check API key.',
            error: error.message 
        });
    }
});

export default router;
