import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Online Complaint Management System</h1>
        <p style={styles.subtitle}>Submit, track, and resolve complaints efficiently</p>
        {!user && (
          <div style={styles.actions}>
            <Link to="/login" style={styles.primaryBtn}>Get Started</Link>
            <Link to="/register" style={styles.secondaryBtn}>Sign Up</Link>
          </div>
        )}
      </div>

      <div style={styles.features}>
        {[
          { icon: '📝', title: 'Easy Submission', desc: 'Submit complaints in seconds with our simple form' },
          { icon: '📊', title: 'Track Status', desc: 'Monitor your complaint status in real-time' },
          { icon: '⚡', title: 'Quick Resolution', desc: 'Get responses from admin team promptly' },
          { icon: '🔒', title: 'Secure', desc: 'Your data is protected with JWT authentication' }
        ].map(f => (
          <div key={f.title} style={styles.featureCard}>
            <div style={styles.icon}>{f.icon}</div>
            <h3>{f.title}</h3>
            <p style={{ color: '#666' }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '1000px', margin: '0 auto', padding: '40px 16px' },
  hero: { textAlign: 'center', marginBottom: '60px' },
  title: { fontSize: '42px', color: '#1a73e8', marginBottom: '12px' },
  subtitle: { fontSize: '20px', color: '#666', marginBottom: '28px' },
  actions: { display: 'flex', gap: '16px', justifyContent: 'center' },
  primaryBtn: { background: '#1a73e8', color: '#fff', padding: '12px 32px', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold' },
  secondaryBtn: { background: '#fff', color: '#1a73e8', padding: '12px 32px', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold', border: '2px solid #1a73e8' },
  features: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' },
  featureCard: { background: '#fff', padding: '28px', borderRadius: '8px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', textAlign: 'center' },
  icon: { fontSize: '48px', marginBottom: '12px' }
};
