import React from 'react';
import { Link } from 'react-router-dom';

export default function App() {
  return (
    <div>
      <h2>หน้าแรก</h2>
      <p>ไปที่ <Link to="/dashboard">Dashboard</Link></p>
    </div>
  );
}
