import { Link, Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="auth-shell">
      <Link to="/" className="brand brand-auth">
        DPCA
      </Link>
      <div className="auth-card">
        <Outlet />
      </div>
      <p className="auth-footer-note">
        Preliminary compliance assessment tool. Not an official NDPC
        certification and not a substitute for legal advice.
      </p>
    </div>
  );
}
