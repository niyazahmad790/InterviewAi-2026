import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Auth from './pages/Auth';

export const ServerURL = import.meta.env.VITE_SERVER_URL || 'http://localhost:5000';

function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#000', marginTop: '20px' }}>
      <div style={{ maxWidth: '450px', margin: '0 auto', fontFamily: 'Arial, sans-serif', padding: '20px' }}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/auth' element={<Auth />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

