import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transactions" element={<TransactionList />} />
        <Route path="/reports" element={<div className="card">Reports Coming Soon</div>} />
        <Route path="/settings" element={<div className="card">Settings Coming Soon</div>} />
      </Routes>
    </Layout>
  );
}

export default App;
