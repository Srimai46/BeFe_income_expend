import React from 'react';

export default function EntryList({ title, items = [], onDelete }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <table>
        <thead>
          <tr>
            <th>ชื่อ</th>
            <th>จำนวน</th>
            <th>หมวดหมู่</th>
            <th>วันที่</th>
            <th>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center' }}>
                ไม่มีข้อมูล
              </td>
            </tr>
          ) : (
            items.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{Number(item.amount).toLocaleString()}</td>
                <td>{item.category || '-'}</td>
                <td>{new Date(item.date).toLocaleDateString()}</td>
                <td>
                  <button onClick={() => onDelete(item.id)}>ลบ</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
