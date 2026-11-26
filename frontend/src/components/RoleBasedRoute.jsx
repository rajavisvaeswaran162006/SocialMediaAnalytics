import { Navigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';

export default function RoleBasedRoute({ allowedRoles = [], children }) {
  const { user, loading } = useAuthContext();

  if (loading) {
    return null;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const normalizedRole = (user.role || '').trim().toLowerCase();
  const normalizedAllowed = allowedRoles.map((r) => (r || '').trim().toLowerCase());
  if (!normalizedAllowed.includes(normalizedRole)) {
    return <Navigate to="/403" replace />;
  }

  return children || null;
}
