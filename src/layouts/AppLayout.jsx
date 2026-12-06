import Navbar from '../components/Navbar.jsx';
const LINKS_BY_VARIANT = {
  business: [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/profile', label: 'Business Profile' },
    { to: '/assessment', label: 'New Assessment' },
    { to: '/assessments', label: 'History' }
  ],
  admin: [
    { to: '/admin', label: 'Admin Dashboard' },
    { to: '/admin/rules', label: 'Rules' },
    { to: '/admin/users', label: 'Users' },
    { to: '/admin/assessments', label: 'Assessments' }
  ]
};
export default function AppLayout({ variant = 'business', children }) {
  return (
    <div className="app-shell">
      <Navbar links={LINKS_BY_VARIANT[variant] || []} />
      <main className="app-main">{children}</main>
    </div>
  );
}
