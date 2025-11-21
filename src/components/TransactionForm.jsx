import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const TransactionForm = ({ onClose }) => {
  const { addTransaction } = useFinance();
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: 'expense',
    category: '',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount) return;
    
    addTransaction({
      ...formData,
      amount: parseFloat(formData.amount)
    });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Add Transaction</h2>
          <button onClick={onClose} className="text-muted hover:text-main">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-md">
          <div>
            <label className="block text-sm text-muted mb-1">Type</label>
            <div className="flex gap-md">
              <button
                type="button"
                className={`btn w-full ${formData.type === 'income' ? 'btn-primary' : 'bg-hover'}`}
                onClick={() => setFormData({ ...formData, type: 'income' })}
              >
                Income
              </button>
              <button
                type="button"
                className={`btn w-full ${formData.type === 'expense' ? 'btn-primary' : 'bg-hover'}`}
                onClick={() => setFormData({ ...formData, type: 'expense' })}
              >
                Expense
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm text-muted mb-1">Description</label>
            <input
              type="text"
              className="input"
              placeholder="e.g. Grocery Shopping"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm text-muted mb-1">Amount</label>
            <input
              type="number"
              className="input"
              placeholder="0.00"
              min="0"
              step="0.01"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm text-muted mb-1">Category</label>
            <input
              type="text"
              className="input"
              placeholder="e.g. Food, Rent, Salary"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm text-muted mb-1">Date</label>
            <input
              type="date"
              className="input"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary mt-2">
            Add Transaction
          </button>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;
