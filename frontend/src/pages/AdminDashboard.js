import { useState } from 'react';

const STATUS_COLORS = {
  OPEN: '#f59e0b', IN_PROGRESS: '#3b82f6', RESOLVED: '#10b981', REJECTED: '#ef4444'
};

const INITIAL_COMPLAINTS = [
  { id: 1, title: 'Login Issue', description: 'Cannot login to my account since yesterday', category: 'Technical', status: 'IN_PROGRESS', adminResponse: 'We are investigating', username: 'john', createdAt: '2024-01-15' },
  { id: 2, title: 'Billing Error', description: 'I was charged twice for the same service', category: 'Billing', status: 'RESOLVED', adminResponse: 'Refund processed', username: 'john', createdAt: '2024-01-10' },
  { id: 3, title: 'Slow Performance', description: 'The app is very slow during peak hours', category: 'Technical', status: 'OPEN', adminResponse: null, username: 'sarah', createdAt: '2024-01-20' },
  { id: 4, title: 'Feature Request', description: 'Please add dark mode to the app', category: 'Product', status: 'REJECTED', adminResponse: 'Not in roadmap', username: 'mike', createdAt: '2024-01-05' },
  { id: 5, title: 'Payment Failed', description: 'My payment keeps failing at checkout', category: 'Billing', status: 'OPEN', adminResponse: null, username: 'sarah', createdAt: '2024-01-22' },
  { id: 6, title: 'App Crash', description: 'App crashes when uploading files larger than 5MB', category: 'Technical', status: 'IN_PROGRESS', adminResponse: 'Fix in next release', username: 'mike', createdAt: '2024-01-18' },
];

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState(INITIAL_COMPLAINTS);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ status: '', adminResponse: '' });

  const openModal = (c) => {
    setSelected(c);
    setForm({ status: c.status, adminResponse: c.adminResponse || '' });
  };

  const handleUpdate = () => {
    setComplaints(complaints.map(c =>
      c.id === selected.id ? { ...c, status: form.status, adminResponse: form.adminResponse } : c
    ));
    setSelected(null);
  };

  const stats = {
    total: complaints.length,
    open: complaints.filter(c => c.status === 'OPEN').length,
    inProgress: complaints.filter(c => c.status === 'IN_PROGRESS').length,
    resolved: complaints.filter(c => c.status === 'RESOLVED').length,
  };

  return (
    <div style={styles.container}>
      <h2>Admin Dashboard</h2>

      <div style={styles.statsRow}>
        {[['Total', stats.total, '#6366f1'], ['Open', stats.open, '#f59e0b'],
          ['In Progress', stats.inProgress, '#3b82f6'], ['Resolved', stats.resolved, '#10b981']
        ].map(([label, val, color]) => (
          <div key={label} style={{ ...styles.statCard, borderTop: `4px solid ${color}` }}>
            <div style={{ fontSize: '28px', fontWeight: 'bold', color }}>{val}</div>
            <div style={{ color: '#666' }}>{label}</div>
          </div>
        ))}
      </div>

      <table style={styles.table}>
        <thead>
          <tr style={styles.thead}>
            <th>ID</th><th>Title</th><th>Category</th><th>User</th><th>Status</th><th>Date</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map(c => (
            <tr key={c.id} style={styles.tr}>
              <td>#{c.id}</td>
              <td>{c.title}</td>
              <td>{c.category}</td>
              <td>{c.username}</td>
              <td><span style={{ ...styles.badge, background: STATUS_COLORS[c.status] }}>{c.status}</span></td>
              <td>{c.createdAt}</td>
              <td><button onClick={() => openModal(c)} style={styles.editBtn}>Manage</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h3>Manage Complaint #{selected.id}</h3>
            <p><strong>{selected.title}</strong></p>
            <p style={{ color: '#555', marginBottom: '12px' }}>{selected.description}</p>
            <select style={styles.input} value={form.status}
              onChange={e => setForm({ ...form, status: e.target.value })}>
              {['OPEN', 'IN_PROGRESS', 'RESOLVED', 'REJECTED'].map(s => <option key={s}>{s}</option>)}
            </select>
            <textarea style={{ ...styles.input, height: '80px' }} placeholder="Response to user..."
              value={form.adminResponse} onChange={e => setForm({ ...form, adminResponse: e.target.value })} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleUpdate} style={styles.saveBtn}>Save</button>
              <button onClick={() => setSelected(null)} style={styles.cancelBtn}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: '1100px', margin: '0 auto', padding: '24px 16px' },
  statsRow: { display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' },
  statCard: { background: '#fff', padding: '20px 28px', borderRadius: '8px', boxShadow: '0 1px 6px rgba(0,0,0,0.1)', flex: '1', minWidth: '120px', textAlign: 'center' },
  table: { width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 1px 6px rgba(0,0,0,0.1)' },
  thead: { background: '#f1f5f9' },
  tr: { borderBottom: '1px solid #e2e8f0' },
  badge: { color: '#fff', padding: '3px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' },
  editBtn: { background: '#1a73e8', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modal: { background: '#fff', padding: '28px', borderRadius: '8px', width: '460px', maxWidth: '90%' },
  input: { display: 'block', width: '100%', padding: '10px', margin: '10px 0', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' },
  saveBtn: { background: '#10b981', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: '4px', cursor: 'pointer' },
  cancelBtn: { background: '#6b7280', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: '4px', cursor: 'pointer' }
};
