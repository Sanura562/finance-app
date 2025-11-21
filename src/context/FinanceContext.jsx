import React, { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext();

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};

export const FinanceProvider = ({ children }) => {
  // Initialize with some dummy data for demonstration, or empty array
  const [transactions, setTransactions] = useState([
    { id: 1, description: 'Freelance Project', amount: 1200, type: 'income', date: '2023-10-25', category: 'Work' },
    { id: 2, description: 'Grocery Shopping', amount: 150, type: 'expense', date: '2023-10-26', category: 'Food' },
    { id: 3, description: 'Monthly Rent', amount: 1200, type: 'expense', date: '2023-11-01', category: 'Housing' },
  ]);

  const addTransaction = (transaction) => {
    setTransactions(prev => [
      { ...transaction, id: Date.now() },
      ...prev
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const getTotals = () => {
    return transactions.reduce(
      (acc, curr) => {
        if (curr.type === 'income') {
          acc.income += Number(curr.amount);
        } else {
          acc.expense += Number(curr.amount);
        }
        acc.balance = acc.income - acc.expense;
        return acc;
      },
      { income: 0, expense: 0, balance: 0 }
    );
  };

  return (
    <FinanceContext.Provider value={{ transactions, addTransaction, deleteTransaction, getTotals }}>
      {children}
    </FinanceContext.Provider>
  );
};
