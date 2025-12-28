import { useState, useEffect } from 'react';
import api from '../api/axios';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import DashboardChart from '../components/DashboardChart';
import AIInsights from '../components/AIInsights';
// Simple Upload Components if separate, but can be inline for MVP or new component

const Dashboard = () => {
    const [transactions, setTransactions] = useState([]);
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [advice, setAdvice] = useState('');

    const fetchTransactions = async () => {
        try {
            const { data } = await api.get('/transactions');
            setTransactions(data);
        } catch (error) {
            console.error("Failed to fetch transactions", error);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    const handleFileUpload = async (e) => {
        e.preventDefault();
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        // Reset state before upload
        setTransactions([]);
        setAdvice('');

        try {
            setUploading(true);
            await api.post('/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            alert('Upload successful!');
            setFile(null);
            fetchTransactions();
        } catch (error) {
            alert('Upload failed');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="container" style={{ padding: '20px 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '24px' }}>
                {/* Left Column: Charts, List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {transactions.length > 0 ? (
                        <>
                            <AIInsights advice={advice} setAdvice={setAdvice} />
                            <DashboardChart transactions={transactions} />
                            <TransactionList transactions={transactions} onDelete={fetchTransactions} />
                        </>
                    ) : (
                        <div className="card" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                            <h3>No Data Available</h3>
                            <p>Please upload a bank statement (CSV) to view your financial insights.</p>
                        </div>
                    )}
                </div>

                {/* Right Column: Add, Upload */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <TransactionForm onTransactionAdded={fetchTransactions} />

                    <div className="card">
                        <h3 style={{ marginTop: 0 }}>Import CSV</h3>
                        <form onSubmit={handleFileUpload}>
                            <input
                                type="file"
                                accept=".csv"
                                onChange={(e) => setFile(e.target.files[0])}
                                style={{ marginBottom: '10px' }}
                            />
                            <button
                                type="submit"
                                className="btn btn-secondary"
                                style={{ width: '100%' }}
                                disabled={!file || uploading}
                            >
                                {uploading ? 'Uploading...' : 'Upload Bank Statement'}
                            </button>
                        </form>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '10px' }}>
                            Columns required: Date, Description, Amount, Category (optional)
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
