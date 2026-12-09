
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children, allowedRole }) {

    const { user, token } = useAuth();

    // Check whether the user is logged in
    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    // Check whether the user has the required role
    if (user.role !== allowedRole) {

        // Redirect to the correct dashboard
        if (user.role === 'admin') {
            return <Navigate to="/admin-dashboard" replace />;
        }

        if (user.role === 'provider') {
            return <Navigate to="/provider-dashboard" replace />;
        }

        return <Navigate to="/customer-dashboard" replace />;
    }

    return children;
}

export default ProtectedRoute;
