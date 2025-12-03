import React, { useEffect, useState } from 'react';
import { listIncomes, createIncome, updateIncome, deleteIncome } from '../api/income';
import { listExpenses, createExpense, updateExpense, deleteExpense } from '../api/expense';

export default function Dashboard() {
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [newIncome, setNewIncome] = useState('');
  const [newExpense, setNewExpense] = useState('');

  // โหลดข้อมูลจาก backend
  useEffect(() => {
    async function fetchData() {
      setIncomes(await listIncomes());
      setExpenses(await listExpenses());
    }
    fetchData();
  }, []);

  // เพิ่มรายรับ
  async function handleAddIncome() {
    if (!newIncome) return;
    const created = await createIncome({ amount: parseFloat(newIncome) });
    setIncomes([...incomes, created]); // อัพเดท state ทันที
    setNewIncome('');
  }

  // เพิ่มรายจ่าย
  async function handleAddExpense() {
    if (!newExpense) return;
    const created = await createExpense({ amount: parseFloat(newExpense) });
    setExpenses([...expenses, created]);
    setNewExpense('');
  }

  // ลบรายรับ
  async function handleDeleteIncome(id) {
    await deleteIncome(id);
    setIncomes(incomes.filter((i) => i.id !== id));
  }

  // ลบรายจ่าย
  async function handleDeleteExpense(id) {
    await deleteExpense(id);
    setExpenses(expenses.filter((e) => e.id !== id));
  }

  // แก้ไขรายรับ
  async function handleUpdateIncome(id, amount) {
    const updated = await updateIncome(id, { amount: parseFloat(amount) });
    setIncomes(incomes.map((i) => (i.id === id ? updated : i)));
  }

  // แก้ไขรายจ่าย
  async function handleUpdateExpense(id, amount) {
    const updated = await updateExpense(id, { amount: parseFloat(amount) });
    setExpenses(expenses.map((e) => (e.id === id ? updated : e)));
  }

  return (
    <div className="container">
      <h2>รายรับ (Income)</h2>
      <input
        type="number"
        value={newIncome}
        onChange={(e) => setNewIncome(e.target.value)}
        placeholder="จำนวนเงิน"
      />
      <button onClick={handleAddIncome}>เพิ่มรายรับ</button>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>จำนวนเงิน</th>
            <th>วันที่</th>
            <th>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {incomes.map((inc) => (
            <tr key={inc.id}>
              <td>{inc.id}</td>
              <td>
                <input
                  type="number"
                  defaultValue={inc.amount}
                  onBlur={(e) => handleUpdateIncome(inc.id, e.target.value)}
                />
              </td>
              <td>{new Date(inc.date).toLocaleDateString()}</td>
              <td>
                <button onClick={() => handleDeleteIncome(inc.id)}>ลบ</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>รายจ่าย (Expense)</h2>
      <input
        type="number"
        value={newExpense}
        onChange={(e) => setNewExpense(e.target.value)}
        placeholder="จำนวนเงิน"
      />
      <button onClick={handleAddExpense}>เพิ่มรายจ่าย</button>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>จำนวนเงิน</th>
            <th>วันที่</th>
            <th>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((exp) => (
            <tr key={exp.id}>
              <td>{exp.id}</td>
              <td>
                <input
                  type="number"
                  defaultValue={exp.amount}
                  onBlur={(e) => handleUpdateExpense(exp.id, e.target.value)}
                />
              </td>
              <td>{new Date(exp.date).toLocaleDateString()}</td>
              <td>
                <button onClick={() => handleDeleteExpense(exp.id)}>ลบ</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
