import React, { useEffect, useState } from 'react';
import { customers } from '../services/api';

export default function CustomerForm({ onSaved, editing, setEditing }) {
  const [form, setForm] = useState({ name:'', email:'', phone:'', company:'', notes:'' });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const submit = async (e) => {
    e.preventDefault();
    if (editing) {
      await customers.update(editing._id, form);
      setEditing(null);
    } else {
      await customers.create(form);
    }
    setForm({ name:'', email:'', phone:'', company:'', notes:'' });
    onSaved();
  };

  return (
    <div>
      <h4>{editing ? 'Edit customer' : 'Add customer'}</h4>
      <form onSubmit={submit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        <input placeholder="Company" value={form.company} onChange={e => setForm({...form, company: e.target.value})} />
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        <div>
          <textarea placeholder="Notes" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
        </div>
        <button type="submit">{editing ? 'Update' : 'Create'}</button>
        {editing && <button type="button" onClick={() => { setEditing(null); setForm({ name:'', email:'', phone:'', company:'', notes:'' }); }}>Cancel</button>}
      </form>
    </div>
  );
}
