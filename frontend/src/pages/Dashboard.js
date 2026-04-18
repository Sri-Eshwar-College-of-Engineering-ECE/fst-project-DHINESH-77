import { useState } from 'react';
import { Link } from 'react-router-dom';

const STATUS_COLORS = {
  OPEN: '#f59e0b', IN_PROGRESS: '#3b82f6', RESOLVED: '#10b981', REJECTED: '#ef4444'
};

const FAKE_COMPLAINTS = [
  { id: 1, title: 'Login Issue', description: 'Cannot login to my account since yesterday', category: 'Technical', status: 'IN_PROGRESS', adminResponse: 'We are investigating this issue', createdAt: '2024-01-15' },
  { id: 2, title: 'Billing Error', description: 'I was charged twice for the same service', category: 'Billing', status: 'RESOLVED', adminResponse: 'Refund has been processed', createdAt: '2024-01-10' },
  { id: 3, title: 'Slow Performance', description: 'The app is very slow during peak hours', category: 'Technical', status: 'OPEN', adminResponse: null, createdAt: '2024-01-20' },
  { id: 4, title: 'Feature Request', description: 'Please add dark mode to the app', category: 'Product', status: 'REJECTED', adminResponse: 'Not in our current roadmap', createdAt: '2024-01-05' },
];

export default function Dashboard() {
  const [complaints, setComplaints] = useState(FAKE_COMPLAINTS);

  const handleDelete = (id) => {
    if (!window.confirm('Delete this complaint?')) return;
    setComplaints(complaints.filter(c => c.id !== id));
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>My Complaints</h2>
        <Link to="/submit" style={styles.newBtn}>+ New Complaint</Link>
      </div>
      {complaints.length === 0 ? (
        <p style={{ color: '#666' }}>No complaints yet. <Link to="/submit">Submit one</Link></p>
      ) : (
        complaints.map(c => (
          <div key={c.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <strong>{c.title}</strong>
              <span style={{ ...styles.badge, background: STATUS_COLORS[c.status] }}>{c.status}</span>
            </div>
            <p style={styles.meta}>📁 {c.category} &nbsp;|&nbsp; 🕒 {c.createdAt}</p>
            <p style={styles.desc}>{c.description}</p>
            {c.adminResponse && (
              <div style={styles.adminReply}>
                <strong>Admin Response:</strong> {c.adminResponse}
              </div>
            )}
            <button onClick={() => handleDelete(c.id)} style={styles.deleteBtn}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: '800px', margin: '0 auto', padding: '24px 16px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  newBtn: { background: '#1a73e8', color: '#fff', padding: '8px 16px', borderRadius: '4px', textDecoration: 'none' },
  card: { background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 6px rgba(0,0,0,0.1)', marginBottom: '16px' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  badge: { color: '#fff', padding: '3px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' },
  meta: { color: '#666', fontSize: '13px', margin: '6px 0' },
  desc: { color: '#333', margin: '8px 0' },
  adminReply: { background: '#e8f5e9', padding: '10px', borderRadius: '4px', marginTop: '8px', fontSize: '14px' },
  deleteBtn: { marginTop: '10px', background: '#ef4444', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: '4px', cursor: 'pointer' }
};
