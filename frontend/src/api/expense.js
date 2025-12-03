// src/api/expense.js
import axios from './client';

// ดึงรายการรายจ่ายทั้งหมด
export async function listExpenses() {
  const res = await axios.get('/api/expenses');
  return res.data;
}

// เพิ่มรายจ่ายใหม่
export async function createExpense(payload) {
  const res = await axios.post('/api/expenses', payload);
  return res.data;
}

// อัพเดทรายจ่าย
export async function updateExpense(id, payload) {
  const res = await axios.put(`/api/expenses/${id}`, payload);
  return res.data;
}

// ลบรายจ่าย
export async function deleteExpense(id) {
  await axios.delete(`/api/expenses/${id}`);
}
