import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
const { user, isAuthenticated, isLoading } = useAuth();
const location = useLocation();
if (isLoading) {
return (
<div className="loading-container" style={{
display: 'flex',
justifyContent: 'center',
alignItems: 'center',
height: '100vh',
fontSize: '1.2rem',
color: '#667eea'
}}>
Loading...
</div>
);
}
if (!isAuthenticated()) {
return <Navigate to="/login" state={{ from: location }} replace />;
}
if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
const redirectPath = user.role === 'student' ? '/' : `/${user.role}`;
return <Navigate to={redirectPath} replace />;
}
return children;
};
export default ProtectedRoute;