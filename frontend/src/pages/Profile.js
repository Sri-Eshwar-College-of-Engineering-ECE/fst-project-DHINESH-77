import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    fullName: user?.username === 'admin' ? 'Admin User' : 'John Smith',
    email: user?.username === 'admin' ? 'admin@complaintms.com' : 'john@example.com',
    phone: '+1 (555) 234-5678',
    department: user?.username === 'admin' ? 'IT Administration' : 'Customer Support',
  });

  const handleSave = (e) => {
    e.preventDefault();
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const stats = user?.role === 'ADMIN'
    ? [['Total Managed', 113], ['Resolved', 85], ['Pending', 20], ['Rejected', 8]]
    : [['Submitted', 4], ['Resolved', 2], ['In Progress', 1], ['Rejected', 1]];

  return (
    <div style={styles.container}>
      <div style={styles.profileCard}>
        {/* Avatar */}
        <div style={styles.avatarSection}>
          <div style={styles.avatar}>{form.fullName.charAt(0)}</div>
          <div>
            <h2 style={styles.name}>{form.fullName}</h2>
            <span style={styles.roleBadge}>{user?.role}</span>
          </div>
        </div>

        {saved && <div style={styles.success}>✅ Profile updated successfully!</div>}

        {/* Stats */}
        <div style={styles.statsRow}>
          {stats.map(([label, val]) => (
            <div key={label} style={styles.statBox}>
              <div style={styles.statVal}>{val}</div>
              <div style={styles.statLabel}>{label}</div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div style={styles.formSection}>
          <div style={styles.formHeader}>
            <h3>Personal Information</h3>
            {!editing && <button onClick={() => setEditing(true)} style={styles.editBtn}>✏️ Edit</button>}
          </div>

          <form onSubmit={handleSave}>
            <div style={styles.grid}>
              {[
                ['Full Name', 'fullName'],
                ['Email', 'email'],
                ['Phone', 'phone'],
                ['Department', 'department'],
              ].map(([label, key]) => (
                <div key={key} style={styles.field}>
                  <label style={styles.label}>{label}</label>
                  {editing ? (
                    <input style={styles.input} value={form[key]}
                      onChange={e => setForm({ ...form, [key]: e.target.value })} />
                  ) : (
                    <div style={styles.value}>{form[key]}</div>
                  )}
                </div>
              ))}
              <div style={styles.field}>
                <label style={styles.label}>Username</label>
                <div style={styles.value}>@{user?.username}</div>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Member Since</label>
                <div style={styles.value}>January 2024</div>
              </div>
            </div>

            {editing && (
              <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                <button type="submit" style={styles.saveBtn}>Save Changes</button>
                <button type="button" onClick={() => setEditing(false)} style={styles.cancelBtn}>Cancel</button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '800px', margin: '40px auto', padding: '0 16px' },
  profileCard: { background: '#fff', borderRadius: '12px', boxShadow: '0 2px 12px rgba(0,0,0,0.1)', padding: '32px' },
  avatarSection: { display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '28px' },
  avatar: { width: '80px', height: '80px', borderRadius: '50%', background: '#1a73e8', color: '#fff', fontSize: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' },
  name: { fontSize: '24px', marginBottom: '6px' },
  roleBadge: { background: '#e3f2fd', color: '#1a73e8', padding: '3px 12px', borderRadius: '12px', fontSize: '13px', fontWeight: 'bold' },
  statsRow: { display: 'flex', gap: '12px', marginBottom: '28px', flexWrap: 'wrap' },
  statBox: { flex: '1', minWidth: '100px', background: '#f8fafc', padding: '16px', borderRadius: '8px', textAlign: 'center', border: '1px solid #e2e8f0' },
  statVal: { fontSize: '24px', fontWeight: 'bold', color: '#1a73e8' },
  statLabel: { fontSize: '12px', color: '#666', marginTop: '4px' },
  formSection: { borderTop: '1px solid #e2e8f0', paddingTop: '24px' },
  formHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
  field: {},
  label: { fontSize: '12px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '4px' },
  value: { fontSize: '15px', color: '#1e293b', padding: '8px 0', borderBottom: '1px solid #f1f5f9' },
  input: { width: '100%', padding: '8px 10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box', fontSize: '15px' },
  editBtn: { background: '#f1f5f9', border: '1px solid #e2e8f0', padding: '6px 16px', borderRadius: '4px', cursor: 'pointer' },
  saveBtn: { background: '#1a73e8', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '4px', cursor: 'pointer' },
  cancelBtn: { background: '#f1f5f9', border: '1px solid #e2e8f0', padding: '10px 24px', borderRadius: '4px', cursor: 'pointer' },
  success: { background: '#e8f5e9', color: '#2e7d32', padding: '10px', borderRadius: '4px', marginBottom: '16px' },
};
