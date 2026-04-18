import { useState } from 'react';

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div style={styles.container}>
      <div style={styles.left}>
        <h2 style={styles.title}>Contact Us</h2>
        <p style={styles.sub}>Have questions? We're here to help.</p>
        <div style={styles.infoBlock}>
          <div style={styles.infoItem}>📧 <span>support@complaintms.com</span></div>
          <div style={styles.infoItem}>📞 <span>+1 (800) 123-4567</span></div>
          <div style={styles.infoItem}>📍 <span>123 Main Street, New York, NY 10001</span></div>
          <div style={styles.infoItem}>🕒 <span>Mon - Fri, 9am - 6pm EST</span></div>
        </div>
      </div>

      <div style={styles.card}>
        {success && <div style={styles.success}>✅ Message sent! We'll get back to you within 24 hours.</div>}
        <form onSubmit={handleSubmit}>
          <div style={styles.row}>
            <input style={styles.input} placeholder="Your Name" value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })} required />
            <input style={styles.input} type="email" placeholder="Your Email" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <input style={styles.input} placeholder="Subject" value={form.subject}
            onChange={e => setForm({ ...form, subject: e.target.value })} required />
          <textarea style={{ ...styles.input, height: '140px', resize: 'vertical' }}
            placeholder="Your message..." value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })} required />
          <button style={styles.btn} type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '1000px', margin: '40px auto', padding: '0 16px', display: 'flex', gap: '40px', flexWrap: 'wrap' },
  left: { flex: '1', minWidth: '240px' },
  title: { fontSize: '32px', color: '#1a73e8', marginBottom: '8px' },
  sub: { color: '#666', marginBottom: '32px' },
  infoBlock: { display: 'flex', flexDirection: 'column', gap: '16px' },
  infoItem: { display: 'flex', alignItems: 'center', gap: '12px', fontSize: '15px', color: '#333' },
  card: { flex: '2', minWidth: '300px', background: '#fff', padding: '32px', borderRadius: '8px', boxShadow: '0 2px 12px rgba(0,0,0,0.1)' },
  row: { display: 'flex', gap: '12px' },
  input: { display: 'block', width: '100%', padding: '10px', margin: '8px 0', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '12px', background: '#1a73e8', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '8px', fontSize: '15px' },
  success: { background: '#e8f5e9', color: '#2e7d32', padding: '12px', borderRadius: '4px', marginBottom: '16px' }
};
