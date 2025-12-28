const fs = require('fs');
const path = require('path');

const categories = ['Food', 'Housing', 'Transport', 'Entertainment', 'Health', 'Utilities', 'Shopping', 'Salary', 'Freelance'];
const types = ['expense', 'expense', 'expense', 'expense', 'expense', 'expense', 'expense', 'income', 'income'];

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomDate(start, end) {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString().split('T')[0];
}

const lines = ['Date,Description,Category,Amount'];

for (let i = 0; i < 1200; i++) {
    const index = getRandomInt(0, categories.length - 1);
    const category = categories[index];
    const type = types[index];
    let amount = getRandomInt(10, 5000);

    if (type === 'expense') {
        amount = -amount;
    }

    const description = `${category} Transaction ${i + 1}`;
    const date = getRandomDate(new Date(2023, 0, 1), new Date(2023, 11, 31));

    lines.push(`${date},${description},${category},${amount}`);
}

fs.writeFileSync(path.join(__dirname, 'sample_transactions_large.csv'), lines.join('\n'));
console.log('Generated sample_transactions_large.csv with 1200 records');
