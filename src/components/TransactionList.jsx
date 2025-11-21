import React, { useState } from 'react';
import { Trash2, Plus } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import TransactionForm from './TransactionForm';

const TransactionList = () => {
  const { transactions, deleteTransaction } = useFinance();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="transactions">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">All Transactions</h2>
        <button onClick={() => setShowForm(true)} className="btn btn-primary gap-sm">
          <Plus size={20} />
          Add Transaction
        </button>
      </div>

      <div className="flex flex-col gap-sm">
        {transactions.length === 0 ? (
          <div className="card text-muted text-center py-8">No transactions found</div>
        ) : (
          transactions.map(t => (
            <div key={t.id} className="card flex justify-between items-center py-4">
              <div className="flex flex-col gap-xs">
                <span className="font-medium text-lg">{t.description}</span>
                <div className="flex gap-md text-sm text-muted">
                  <span>{t.date}</span>
                  <span className="px-2 py-0.5 rounded bg-hover text-xs">{t.category}</span>
                </div>
              </div>
              <div className="flex items-center gap-lg">
                <span className={`font-bold text-lg ${t.type === 'income' ? 'text-success' : 'text-danger'}`}>
                  {t.type === 'income' ? '+' : '-'}LKR {Number(t.amount).toFixed(2)}
                </span>
                <button 
                  onClick={() => deleteTransaction(t.id)}
                  className="text-muted hover:text-danger transition-colors p-2"
                  title="Delete transaction"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showForm && <TransactionForm onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default TransactionList;
