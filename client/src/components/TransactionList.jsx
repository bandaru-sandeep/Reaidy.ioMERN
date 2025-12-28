import { format } from 'date-fns'; // We might need to install date-fns or just use native Date
import api from '../api/axios';

const TransactionList = ({ transactions, onDelete }) => {

    // Helper to format date if date-fns not installed
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString();
    };

    const handleDelete = async (id) => {
        if (confirm('Are you sure?')) {
            try {
                await api.delete(`/transactions/${id}`);
                onDelete();
            } catch (error) {
                console.error("Failed to delete", error);
            }
        }
    };

    return (
        <div className="card fade-in" style={{ marginTop: '20px' }}>
            <h3 style={{ marginTop: 0 }}>Recent Transactions</h3>
            {transactions.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)' }}>No transactions found.</p>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--bg-tertiary)', textAlign: 'left' }}>
                                <th style={{ padding: '10px' }}>Date</th>
                                <th style={{ padding: '10px' }}>Description</th>
                                <th style={{ padding: '10px' }}>Category</th>
                                <th style={{ padding: '10px' }}>Amount</th>
                                <th style={{ padding: '10px' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.map((t) => (
                                <tr key={t._id} style={{ borderBottom: '1px solid var(--bg-tertiary)' }}>
                                    <td style={{ padding: '10px' }}>{formatDate(t.date)}</td>
                                    <td style={{ padding: '10px' }}>{t.description}</td>
                                    <td style={{ padding: '10px' }}>
                                        <span style={{
                                            backgroundColor: 'var(--bg-tertiary)',
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            fontSize: '0.85rem'
                                        }}>
                                            {t.category}
                                        </span>
                                    </td>
                                    <td style={{
                                        padding: '10px',
                                        color: t.type === 'income' ? 'var(--success-color)' : 'var(--danger-color)',
                                        fontWeight: 'bold'
                                    }}>
                                        {t.type === 'income' ? '+' : '-'}₹{t.amount}
                                    </td>
                                    <td style={{ padding: '10px' }}>
                                        <button
                                            onClick={() => handleDelete(t._id)}
                                            style={{ color: 'var(--text-secondary)', background: 'none', fontSize: '1.2rem' }}
                                            title="Delete"
                                        >
                                            &times;
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default TransactionList;
