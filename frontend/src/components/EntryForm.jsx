import React, { useState } from 'react';

export default function EntryForm({ type = 'income', onSubmit }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount) {
      alert('กรุณากรอกชื่อรายการและจำนวนเงิน');
      return;
    }
    onSubmit({
      title,
      amount: Number(amount),
      category,
      note,
      date: date ? new Date(date) : new Date(),
    });
    // reset form
    setTitle('');
    setAmount('');
    setCategory('');
    setNote('');
    setDate('');
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>{type === 'income' ? 'เพิ่มรายรับ' : 'เพิ่มรายจ่าย'}</h3>
      <div className="flex">
        <input
          type="text"
          placeholder="ชื่อรายการ"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="จำนวนเงิน"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
      <div className="flex">
        <input
          type="text"
          placeholder="หมวดหมู่"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
      <textarea
        placeholder="หมายเหตุ"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <button type="submit">บันทึก</button>
    </form>
  );
}
