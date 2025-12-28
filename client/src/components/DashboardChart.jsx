import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const DashboardChart = ({ transactions }) => {
    // Process data for charts
    const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);

    const categories = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
        categories[t.category] = (categories[t.category] || 0) + t.amount;
    });

    const barData = {
        labels: ['Income', 'Expense'],
        datasets: [
            {
                label: 'Amount (₹)',
                data: [income, expense],
                backgroundColor: ['#22c55e', '#ef4444'],
            },
        ],
    };

    const doughnutData = {
        labels: Object.keys(categories),
        datasets: [
            {
                data: Object.values(categories),
                backgroundColor: [
                    '#38bdf8', '#818cf8', '#c084fc', '#f472b6', '#fb7185', '#fdba74'
                ],
                borderColor: '#1e293b',
                borderWidth: 2,
            },
        ],
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            <div className="card">
                <h3 style={{ marginTop: 0, textAlign: 'center' }}>Total Overview</h3>
                <Bar options={{ responsive: true }} data={barData} />
            </div>
            <div className="card">
                <h3 style={{ marginTop: 0, textAlign: 'center' }}>Expense Breakdown</h3>
                <div style={{ maxHeight: '300px', display: 'flex', justifyContent: 'center' }}>
                    {Object.keys(categories).length > 0 ? (
                        <Doughnut data={doughnutData} />
                    ) : (
                        <p style={{ color: 'var(--text-secondary)' }}>No expense data yet</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DashboardChart;
