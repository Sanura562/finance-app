import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import TransactionForm from './TransactionForm';

const Dashboard = () => {
  const { getTotals, transactions } = useFinance();
  const { income, expense, balance } = getTotals();
  const [showForm, setShowForm] = useState(false);

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="dashboard">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Dashboard Overview</h2>
        <button onClick={() => setShowForm(true)} className="btn btn-primary gap-sm">
          <Plus size={20} />
          Add Transaction
        </button>
      </div>

      <div className="grid mb-8" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        <div className="card">
          <h3 className="text-muted text-sm font-medium">Total Balance</h3>
          <p className="text-2xl font-bold mt-2">${balance.toFixed(2)}</p>
        </div>
        <div className="card">
          <h3 className="text-muted text-sm font-medium">Income</h3>
          <p className="text-2xl font-bold mt-2 text-success">+${income.toFixed(2)}</p>
        </div>
        <div className="card">
          <h3 className="text-muted text-sm font-medium">Expenses</h3>
          <p className="text-2xl font-bold mt-2 text-danger">-${expense.toFixed(2)}</p>
        </div>
      </div>

      <div className="recent-transactions">
        <h3 className="text-lg font-bold mb-4">Recent Transactions</h3>
        <div className="flex flex-col gap-sm">
          {recentTransactions.length === 0 ? (
            <div className="card text-muted text-center py-8">No transactions yet</div>
          ) : (
            recentTransactions.map(t => (
              <div key={t.id} className="card flex justify-between items-center py-3 px-4">
                <div className="flex flex-col">
                  <span className="font-medium">{t.description}</span>
                  <span className="text-sm text-muted">{t.date} • {t.category}</span>
                </div>
                <span className={`font-bold ${t.type === 'income' ? 'text-success' : 'text-danger'}`}>
                  {t.type === 'income' ? '+' : '-'}${Number(t.amount).toFixed(2)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {showForm && <TransactionForm onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default Dashboard;
