import React, { useState } from 'react';

function App() {
  const [nama, setNama] = useState('');
  const [hasil, setHasil] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setHasil(`Hello, ${nama}!`);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Aplikasi React Sederhana</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Masukkan nama"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
        <button type="submit">Kirim</button>
      </form>
      <h2>{hasil}</h2>
    </div>
  );
}

export default App;
