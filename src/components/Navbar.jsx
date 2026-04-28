import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.brand}>🏠 ApartmentFinder</Link>
      <div className={styles.links}>
        <Link to="/rooms">Rooms</Link>
        {user?.role === 'admin' && <Link to="/admin/rooms">Admin</Link>}
      </div>
      <div className={styles.right}>
        <span>{user?.name}</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
