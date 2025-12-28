import express from 'express';
import multer from 'multer';
import csv from 'csv-parser';
import { Readable } from 'stream';
import Transaction from '../models/Transaction.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/', protect, upload.single('file'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
    }

    const results = [];
    // Strip BOM if present
    const stringBuffer = req.file.buffer.toString();
    const cleanBuffer = stringBuffer.replace(/^\uFEFF/, '');
    const bufferStream = Readable.from(cleanBuffer);

    bufferStream
        .pipe(csv({ mapHeaders: ({ header }) => header.trim() }))
        .on('data', (data) => results.push(data))
        .on('end', async () => {
            try {
                if (results.length === 0) {
                    return res.status(400).json({ message: 'CSV parsed but no rows found.' });
                }

                const transactions = results.map((row) => ({
                    user: req.user._id,
                    description: row.description || row.Description,
                    amount: parseFloat(row.amount || row.Amount),
                    type: (row.amount || row.Amount) < 0 ? 'expense' : 'income',
                    category: row.category || row.Category || 'Uncategorized',
                    date: new Date(row.date || row.Date),
                    source: 'csv',
                }));

                const validTransactions = transactions.filter(t => !isNaN(t.amount) && t.description);

                if (validTransactions.length === 0) {
                    console.error('CSV Import Failed. First row:', results[0]);
                    return res.status(400).json({
                        message: 'No valid transactions found in CSV',
                        debug: {
                            totalRows: results.length,
                            firstRowRaw: results[0]
                        }
                    });
                }

                // Clear existing transactions for this user (Replace mode)
                await Transaction.deleteMany({ user: req.user._id });

                await Transaction.insertMany(validTransactions);
                res.status(201).json({ message: 'Transactions imported successfully', count: validTransactions.length });
            } catch (error) {
                console.error(error);
                res.status(500).json({ message: 'Error importing transactions: ' + error.message });
            }
        });
});

export default router;
