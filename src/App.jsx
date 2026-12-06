import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing.jsx';
import NotFound from './pages/NotFound.jsx';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import Dashboard from './pages/user/Dashboard.jsx';
import BusinessProfile from './pages/user/BusinessProfile.jsx';
import Assessment from './pages/user/Assessment.jsx';
import AssessmentResult from './pages/user/AssessmentResult.jsx';
import AssessmentHistory from './pages/user/AssessmentHistory.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import RuleManagement from './pages/admin/RuleManagement.jsx';
import UserManagement from './pages/admin/UserManagement.jsx';
import AssessmentRecords from './pages/admin/AssessmentRecords.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AppLayout from './layouts/AppLayout.jsx';
import AuthLayout from './layouts/AuthLayout.jsx';
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route path="/dashboard" element={<ProtectedRoute roles={['business']}><AppLayout variant="business"><Dashboard /></AppLayout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute roles={['business']}><AppLayout variant="business"><BusinessProfile /></AppLayout></ProtectedRoute>} />
      <Route path="/assessment" element={<ProtectedRoute roles={['business']}><AppLayout variant="business"><Assessment /></AppLayout></ProtectedRoute>} />
      <Route path="/assessment/:id" element={<ProtectedRoute roles={['business']}><AppLayout variant="business"><AssessmentResult /></AppLayout></ProtectedRoute>} />
      <Route path="/assessments" element={<ProtectedRoute roles={['business']}><AppLayout variant="business"><AssessmentHistory /></AppLayout></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AppLayout variant="admin"><AdminDashboard /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/rules" element={<ProtectedRoute roles={['admin']}><AppLayout variant="admin"><RuleManagement /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute roles={['admin']}><AppLayout variant="admin"><UserManagement /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/assessments" element={<ProtectedRoute roles={['admin']}><AppLayout variant="admin"><AssessmentRecords /></AppLayout></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
