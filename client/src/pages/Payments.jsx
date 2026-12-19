import { useEffect, useState } from 'react';
import api from '../api';

const emptyForm = { amount: '', method: 'cash', note: '', paidOn: '' };

function Payments({ helperId }) {
  const [payments, setPayments] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  const loadPayments = async () => {
    try {
      const { data } = await api.get('/payments', { params: { helperId } });
      setPayments(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load payments');
    }
  };

  useEffect(() => {
    loadPayments();
  }, [helperId]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/payments', { ...form, helperId });
      setForm(emptyForm);
      loadPayments();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save payment');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this payment record?')) return;
    try {
      await api.delete(`/payments/${id}`);
      loadPayments();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete payment');
    }
  };

  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="payments">
      <p className="total">Total paid so far: ₹{totalPaid}</p>
      {error && <p className="error">{error}</p>}

      <form className="inline-form" onSubmit={handleSubmit}>
        <input name="amount" type="number" min="1" placeholder="Amount" value={form.amount} onChange={handleChange} required />
        <input name="paidOn" type="date" value={form.paidOn} onChange={handleChange} />
        <select name="method" value={form.method} onChange={handleChange}>
          <option value="cash">Cash</option>
          <option value="upi">UPI</option>
          <option value="bank">Bank</option>
        </select>
        <input name="note" placeholder="Note (e.g. December salary)" value={form.note} onChange={handleChange} />
        <button type="submit">Add payment</button>
      </form>

      {payments.length === 0 && <p>No payments recorded yet.</p>}
      {payments.map((p) => (
        <div className="payment-item" key={p._id}>
          <span>
            {new Date(p.paidOn).toLocaleDateString('en-IN')} | ₹{p.amount} | {p.method.toUpperCase()}
            {p.note && <> | {p.note}</>}
          </span>
          <button className="danger" onClick={() => handleDelete(p._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Payments;