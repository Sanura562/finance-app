import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useFinance } from '../context/FinanceContext';
import TransactionForm from './TransactionForm';

const Dashboard = () => {
  const { getTotals, getChartData, transactions } = useFinance();
  const { income, expense, balance } = getTotals();
  const chartData = getChartData();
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
          <p className="text-2xl font-bold mt-2">LKR {balance.toFixed(2)}</p>
        </div>
        <div className="card">
          <h3 className="text-muted text-sm font-medium">Income</h3>
          <p className="text-2xl font-bold mt-2 text-success">+LKR {income.toFixed(2)}</p>
        </div>
        <div className="card">
          <h3 className="text-muted text-sm font-medium">Expenses</h3>
          <p className="text-2xl font-bold mt-2 text-danger">-LKR {expense.toFixed(2)}</p>
        </div>
      </div>

      <div className="card mb-8" style={{ height: '300px' }}>
        <h3 className="text-lg font-bold mb-4">Financial Overview</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis 
              dataKey="date" 
              stroke="#71717a" 
              tick={{fontSize: 12}} 
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="#71717a" 
              tick={{fontSize: 12}} 
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `LKR ${value}`}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
              itemStyle={{ color: '#fafafa' }}
            />
            <Area 
              type="monotone" 
              dataKey="income" 
              stroke="#10b981" 
              fillOpacity={1} 
              fill="url(#colorIncome)" 
              strokeWidth={2}
              name="Income"
            />
            <Area 
              type="monotone" 
              dataKey="expense" 
              stroke="#ef4444" 
              fillOpacity={1} 
              fill="url(#colorExpense)" 
              strokeWidth={2}
              name="Expense"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="recent-transactions">
        <h3 className="text-lg font-bold mb-4">Recent Transactions</h3>
        <div className="flex flex-col gap-sm">
          {recentTransactions.length === 0 ? (
            <div className="card text-muted text-center py-8">No transactions yet</div>
          ) : (
            recentTransactions.map(t => (
              <div key={t.id} className="card flex justify-between items-center py-3 px-4 hover:bg-hover transition-colors">
                <div className="flex flex-col">
                  <span className="font-medium">{t.description}</span>
                  <span className="text-sm text-muted">{t.date} • {t.category}</span>
                </div>
                <span className={`font-bold ${t.type === 'income' ? 'text-success' : 'text-danger'}`}>
                  {t.type === 'income' ? '+' : '-'}LKR {Number(t.amount).toFixed(2)}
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
