import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar({ links = [] }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar">
      <Link to={user?.role === 'admin' ? '/admin' : '/dashboard'} className="brand">
        DPCA
      </Link>

      <nav className="navbar-links">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end
            className={({ isActive }) =>
              isActive ? 'navbar-link active' : 'navbar-link'
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="navbar-user">
        <span>
          <strong>{user?.fullName || 'Account'}</strong>{' '}
          <span className="muted">({user?.role})</span>
        </span>
        <button type="button" className="btn btn-ghost" onClick={handleLogout}>
          <LogOut size={16} aria-hidden="true" />
          <span>Log out</span>
        </button>
      </div>
    </header>
  );
}
