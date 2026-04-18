import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>ComplaintMS</Link>
      <div style={styles.links}>
        {user ? (
          <>
            {user.role === 'ADMIN' ? (
              <>
                <Link to="/admin" style={styles.link}>Dashboard</Link>
                <Link to="/statistics" style={styles.link}>Statistics</Link>
              </>
            ) : (
              <>
                <Link to="/dashboard" style={styles.link}>My Complaints</Link>
                <Link to="/submit" style={styles.link}>Submit</Link>
              </>
            )}
            <Link to="/contact" style={styles.link}>Contact</Link>
            <Link to="/profile" style={styles.link}>👤 {user.username}</Link>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
            <Link to="/contact" style={styles.link}>Contact</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', background: '#1a73e8', color: '#fff' },
  brand: { color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '20px' },
  links: { display: 'flex', alignItems: 'center', gap: '16px' },
  link: { color: '#fff', textDecoration: 'none' },
  username: { color: '#e8f0fe' },
  btn: { background: '#fff', color: '#1a73e8', border: 'none', padding: '6px 14px', borderRadius: '4px', cursor: 'pointer' }
};
