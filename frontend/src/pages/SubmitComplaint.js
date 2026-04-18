import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CATEGORIES = ['Technical', 'Billing', 'Service', 'Product', 'Other'];

export default function SubmitComplaint() {
  const [form, setForm] = useState({ title: '', description: '', category: 'Technical' });
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => navigate('/dashboard'), 1500);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Submit a Complaint</h2>
        {success && <p style={styles.success}>✅ Complaint submitted successfully! Redirecting...</p>}
        <form onSubmit={handleSubmit}>
          <input style={styles.input} placeholder="Title" value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })} required />
          <select style={styles.input} value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <textarea style={{ ...styles.input, height: '120px', resize: 'vertical' }}
            placeholder="Describe your complaint..." value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })} required />
          <button style={styles.btn} type="submit">Submit Complaint</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', padding: '40px 16px' },
  card: { background: '#fff', padding: '32px', borderRadius: '8px', boxShadow: '0 2px 12px rgba(0,0,0,0.1)', width: '500px' },
  input: { display: 'block', width: '100%', padding: '10px', margin: '10px 0', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '10px', background: '#1a73e8', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '8px' },
  success: { color: 'green', marginBottom: '12px' }
};
