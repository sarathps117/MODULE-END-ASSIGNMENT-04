const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000/api';

export const auth = {
  login: (credentials) => fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(credentials)
  }).then(r => r.json()),

  register: (data) => fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(data)
  }).then(r => r.json())
};

const authHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
};

export const customers = {
  list: () => fetch(`${API_BASE}/customers`, { headers: authHeaders() }).then(r => r.json()),
  create: (payload) => fetch(`${API_BASE}/customers`, { method:'POST', headers: authHeaders(), body: JSON.stringify(payload) }).then(r => r.json()),
  update: (id, payload) => fetch(`${API_BASE}/customers/${id}`, { method:'PATCH', headers: authHeaders(), body: JSON.stringify(payload) }).then(r => r.json()),
  remove: (id) => fetch(`${API_BASE}/customers/${id}`, { method:'DELETE', headers: authHeaders() }).then(r => r.json())
};
