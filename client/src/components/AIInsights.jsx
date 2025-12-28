import { useState } from 'react';
import api from '../api/axios';

const AIInsights = ({ advice, setAdvice }) => {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const getInsights = async () => {
        setLoading(true);
        setError('');
        try {
            const { data } = await api.post('/ai');
            setAdvice(data.advice);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to get insights. Try adding more transactions first.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card fade-in" style={{ background: 'linear-gradient(145deg, var(--bg-secondary), var(--bg-tertiary))', border: '1px solid var(--accent-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h3 style={{ margin: 0, color: 'var(--accent-color)' }}>AI Financial Advisor</h3>
                <button
                    onClick={getInsights}
                    className="btn btn-primary"
                    disabled={loading}
                >
                    {loading ? 'Analyzing...' : 'Generate New Insights'}
                </button>
            </div>

            {error && <p style={{ color: 'var(--danger-color)' }}>{error}</p>}

            {advice && (
                <div style={{ 
                    whiteSpace: 'pre-wrap', 
                    lineHeight: '1.8',
                    maxHeight: 'none',
                    minHeight: '300px',
                    padding: '20px',
                    backgroundColor: 'rgba(15, 23, 42, 0.5)',
                    borderRadius: '12px',
                    border: '1px solid rgba(56, 189, 248, 0.2)',
                    fontSize: '1rem',
                    color: 'var(--text-primary)',
                    wordWrap: 'break-word',
                    overflowWrap: 'break-word'
                }}>
                    {advice}
                </div>
            )}
            {!advice && !loading && !error && (
                <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                    Click the button to let AI analyze your spending patterns and provide saving tips.
                </p>
            )}
        </div>
    );
};

export default AIInsights;
