import { useEffect, useState } from 'react';
import api from '../api';
import Payments from './Payments.jsx';

const emptyForm = { name: '', role: '', monthlySalary: '', paidLeavesPerMonth: 2, phone: '' };

function Helpers() {
  const [helpers, setHelpers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadHelpers = async () => {
    try {
      const { data } = await api.get('/helpers');
      setHelpers(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load helpers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHelpers();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await api.put(`/helpers/${editingId}`, form);
      } else {
        await api.post('/helpers', form);
      }
      setForm(emptyForm);
      setEditingId(null);
      loadHelpers();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save helper');
    }
  };

  const startEdit = (helper) => {
    setEditingId(helper._id);
    setForm({
      name: helper.name,
      role: helper.role,
      monthlySalary: helper.monthlySalary,
      paidLeavesPerMonth: helper.paidLeavesPerMonth,
      phone: helper.phone || '',
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this helper?')) return;
    try {
      await api.delete(`/helpers/${id}`);
      loadHelpers();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete helper');
    }
  };

  return (
    <div>
      <form className="card" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit helper' : 'Add a helper'}</h2>
        {error && <p className="error">{error}</p>}
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="role" placeholder="Role (maid, cook, driver)" value={form.role} onChange={handleChange} required />
        <input name="monthlySalary" type="number" min="0" placeholder="Monthly salary" value={form.monthlySalary} onChange={handleChange} required />
        <input name="paidLeavesPerMonth" type="number" min="0" placeholder="Paid leaves per month" value={form.paidLeavesPerMonth} onChange={handleChange} />
        <input name="phone" placeholder="Phone (optional)" value={form.phone} onChange={handleChange} />
        <button type="submit">{editingId ? 'Save changes' : 'Add helper'}</button>
        {editingId && (
          <button type="button" className="secondary" onClick={() => { setEditingId(null); setForm(emptyForm); }}>
            Cancel
          </button>
        )}
      </form>

      <h2>Your helpers</h2>
      {loading && <p>Loading...</p>}
      {!loading && helpers.length === 0 && <p>No helpers yet. Add your first one above.</p>}
      {helpers.map((h) => (
        <div className="card" key={h._id}>
          <div className="row-inner">
            <div>
              <strong>{h.name}</strong> ({h.role})
              <br />
              Salary: ₹{h.monthlySalary} | Paid leaves: {h.paidLeavesPerMonth}
              {h.phone && <> | Phone: {h.phone}</>}
            </div>
            <div>
              <button onClick={() => setOpenId(openId === h._id ? null : h._id)}>
                {openId === h._id ? 'Hide payments' : 'Payments'}
              </button>
              <button onClick={() => startEdit(h)}>Edit</button>
              <button className="danger" onClick={() => handleDelete(h._id)}>Delete</button>
            </div>
          </div>
          {openId === h._id && <Payments helperId={h._id} />}
        </div>
      ))}
    </div>
  );
}

export default Helpers;