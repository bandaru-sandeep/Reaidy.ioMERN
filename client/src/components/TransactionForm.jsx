import { useState } from 'react';
import api from '../api/axios';

const TransactionForm = ({ onTransactionAdded }) => {
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('expense');
    const [category, setCategory] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/transactions', {
                description,
                amount: parseFloat(amount),
                type,
                category,
                date
            });
            // Reset form
            setDescription('');
            setAmount('');
            setCategory('');
            onTransactionAdded(); // Refresh parent
        } catch (error) {
            console.error("Error adding transaction", error);
            alert("Failed to add transaction");
        }
    };

    return (
        <div className="card fade-in">
            <h3 style={{ marginTop: 0 }}>Add Transaction</h3>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <input
                        type="text"
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div className="input-group">
                        <input
                            type="number"
                            placeholder="Amount"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <select value={type} onChange={(e) => setType(e.target.value)}>
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>
                    </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div className="input-group">
                        <input
                            type="text"
                            placeholder="Category (e.g. Food)"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Add Transaction
                </button>
            </form>
        </div>
    );
};

export default TransactionForm;
