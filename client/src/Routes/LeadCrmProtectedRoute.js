import React, { useContext, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ConfigContext } from '../Context/ConfigContext';

const LeadCrmProtectedRoute = ({ children, requiredRole, requiredPermission }) => {
  const { isLeadCrmAuthenticated, leadCrmUser, getCurrentUser, leadCrmApiURL } = useContext(ConfigContext);
  const location = useLocation();

  // Check authentication
  useEffect(() => {
    const checkAuth = async () => {
      if (!isLeadCrmAuthenticated) {
        try {
          const response = await fetch(`${leadCrmApiURL}/auth/me`, {
            method: 'GET',
            credentials: 'include'
          });
          
          if (response.ok) {
            const data = await response.json();
            if (data.success) {
              // Update context with current user
              // This would need to be handled in the context
            }
          }
        } catch (error) {
          console.error('Auth check failed:', error);
        }
      }
    };
    
    checkAuth();
  }, [isLeadCrmAuthenticated, leadCrmApiURL]);

  // If not authenticated, redirect to login
  if (!isLeadCrmAuthenticated || !leadCrmUser) {
    return <Navigate to=\"/lead-crm/login\" state={{ from: location }} replace />;
  }

  // Check role if required
  if (requiredRole) {
    const userRole = leadCrmUser.role;
    const allowedRoles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    
    if (!allowedRoles.includes(userRole)) {
      return (
        <div className=\"d-flex justify-content-center align-items-center min-vh-100\">
          <div className=\"text-center\">
            <div className=\"mb-4\">
              <i className=\"ri-forbid-line display-1 text-danger\"></i>
            </div>
            <h3 className=\"mb-3\">Access Denied</h3>
            <p className=\"text-muted mb-4\">
              You don't have permission to access this page.
              <br />
              Required role(s): {allowedRoles.join(', ')}
              <br />
              Your role: {userRole}
            </p>
            <button 
              className=\"btn btn-primary\"
              onClick={() => window.history.back()}
            >
              Go Back
            </button>
          </div>
        </div>
      );
    }
  }

  // Check permission if required (would need to be implemented based on role permissions)
  if (requiredPermission) {
    // This would need to check against the role permissions
    // For now, we'll just check basic role-based permissions
    const userRole = leadCrmUser.role;
    let hasPermission = false;
    
    switch (requiredPermission) {
      case 'manage_employees':
        hasPermission = userRole === 'ADMIN';
        break;
      case 'import_leads':
        hasPermission = userRole === 'TL';
        break;
      case 'process_leads':
        hasPermission = userRole === 'EXEC';
        break;
      default:
        hasPermission = true; // Default allow if permission not recognized
    }
    
    if (!hasPermission) {
      return (
        <div className=\"d-flex justify-content-center align-items-center min-vh-100\">
          <div className=\"text-center\">
            <div className=\"mb-4\">
              <i className=\"ri-lock-line display-1 text-warning\"></i>
            </div>
            <h3 className=\"mb-3\">Insufficient Permissions</h3>
            <p className=\"text-muted mb-4\">
              You don't have the required permission: <strong>{requiredPermission}</strong>
            </p>
            <button 
              className=\"btn btn-primary\"
              onClick={() => window.history.back()}
            >
              Go Back
            </button>
          </div>
        </div>
      );
    }
  }

  return children;
};

export default LeadCrmProtectedRoute;