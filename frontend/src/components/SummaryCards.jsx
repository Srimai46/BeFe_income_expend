import React from 'react';

function currency(n) {
  return Number(n || 0).toLocaleString('th-TH', {
    style: 'currency',
    currency: 'THB',
  });
}

export default function SummaryCards({ incomes = [], expenses = [] }) {
  const totalIncome = incomes.reduce((sum, i) => sum + Number(i.amount), 0);
  const totalExpense = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const balance = totalIncome - totalExpense;

  return (
    <div className="grid">
      <div className="card">
        <strong>💰 รายรับรวม:</strong> {currency(totalIncome)}
      </div>
      <div className="card">
        <strong>💸 รายจ่ายรวม:</strong> {currency(totalExpense)}
      </div>
      <div className="card">
        <strong>📊 คงเหลือ:</strong> {currency(balance)}
      </div>
    </div>
  );
}
