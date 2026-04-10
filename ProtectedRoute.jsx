import React from 'react';
import { Navigate } from 'react-router-dom';


const ProtectedRoute = ({ children, allowedRoles }) => {
  const user = JSON.parse(localStorage.getItem('loggedInUser'));
  // If allowedRoles is not provided, allow all logged-in users
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (!allowedRoles) {
    return children;
  }
  // Support both string and array for allowedRoles
  const rolesArray = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
  if (!rolesArray.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;
