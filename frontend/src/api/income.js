// src/api/income.js
import axios from './client';

// ดึงรายการรายรับทั้งหมด
export async function listIncomes() {
  const res = await axios.get('/api/incomes');
  return res.data;
}

// เพิ่มรายรับใหม่
export async function createIncome(payload) {
  const res = await axios.post('/api/incomes', payload);
  return res.data;
}

// อัพเดทรายรับ
export async function updateIncome(id, payload) {
  const res = await axios.put(`/api/incomes/${id}`, payload);
  return res.data;
}

// ลบรายรับ
export async function deleteIncome(id) {
  await axios.delete(`/api/incomes/${id}`);
}
