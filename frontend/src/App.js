import React, { useState } from 'react';
import Login from './components/Login';
import CustomerList from './components/CustomerList';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));

  return (
    <div style={{ maxWidth: 900, margin: '20px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Simple CRM</h1>
      {!loggedIn ? (
        <Login onLogin={() => setLoggedIn(true)} />
      ) : (
        <>
          <button onClick={() => { localStorage.removeItem('token'); setLoggedIn(false); }}>Logout</button>
          <CustomerList />
        </>
      )}
    </div>
  );
}
