import React, { useEffect, useState } from 'react';
import { customers } from '../services/api';
import CustomerForm from './CustomerForm';

export default function CustomerList() {
  const [list, setList] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const data = await customers.list();
    setList(Array.isArray(data) ? data : []);
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    await customers.remove(id);
    load();
  };

  return (
    <div>
      <h3>Customers</h3>
      <CustomerForm onSaved={load} editing={editing} setEditing={setEditing} />
      <table border="1" cellPadding="8" style={{ width:'100%', marginTop:10 }}>
        <thead><tr><th>Name</th><th>Company</th><th>Email</th><th>Phone</th><th>Actions</th></tr></thead>
        <tbody>
          {list.map(c => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.company}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>
                <button onClick={() => setEditing(c)}>Edit</button>
                <button onClick={() => handleDelete(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
