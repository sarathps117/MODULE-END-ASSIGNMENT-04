import React, { useState } from 'react';
import { auth } from '../services/api';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const res = await auth.login(form);
    if (res.token) {
      localStorage.setItem('token', res.token);
      onLogin();
    } else {
      setErr(res.msg || JSON.stringify(res));
    }
  };

  return (
    <div>
      <h3>Login</h3>
      <form onSubmit={submit}>
        <div><input placeholder="username" value={form.username} onChange={e => setForm({...form, username: e.target.value})} /></div>
        <div><input placeholder="password" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} /></div>
        <button type="submit">Login</button>
      </form>
      {err && <div style={{color:'red'}}>{err}</div>}
    </div>
  );
}
