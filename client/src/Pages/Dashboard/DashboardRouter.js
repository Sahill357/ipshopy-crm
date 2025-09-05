import React, { useContext, useEffect } from 'react';
import { ConfigContext } from '../../Context/ConfigContext';
import { Navigate } from 'react-router-dom';
import AdminDashboard from './AdminDashboard';
import EmployeeDashboard from './EmployeeDashboard';
import HRDashboard from './HRDashboard';
import TeamDashboard from './TeamDashboard';
import ExecutiveDashboard from './ExecutiveDashboard';
import ViewerDashboard from './ViewerDashboard';

const DashboardRouter = () => {
  const { userInfo, token, isLeadCrmAuthenticated, leadCrmUser, userType } = useContext(ConfigContext);

  // Check authentication for both legacy and Lead CRM users
  const isAuthenticated = token || isLeadCrmAuthenticated || localStorage.getItem('token') || localStorage.getItem('lead_crm_token');
  
  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/Login" replace />;
  }

  // Get current user data (Lead CRM or legacy)
  const currentUser = leadCrmUser || userInfo;
  
  // Debug logging
  console.log('DashboardRouter Debug:', {
    isAuthenticated,
    userType,
    leadCrmUser,
    userInfo,
    currentUser,
    isLeadCrmAuthenticated
  });
  
  // If user info is not loaded yet, show loading
  if (!currentUser || (typeof currentUser === 'object' && Object.keys(currentUser).length === 0)) {
    // Try to get user data from localStorage directly as fallback
    const leadCrmUserFromStorage = localStorage.getItem('lead_crm_user');
    const userInfoFromStorage = localStorage.getItem('user_info');
    
    if (leadCrmUserFromStorage && leadCrmUserFromStorage !== 'null') {
      try {
        const userData = JSON.parse(leadCrmUserFromStorage);
        if (userData && userData.id) {
          // Use the data from localStorage directly
          console.log('Using Lead CRM data from localStorage:', userData);
          return renderDashboardByRole(userData.role);
        }
      } catch (e) {
        console.error('Error parsing lead_crm_user from localStorage:', e);
      }
    }
    
    if (userInfoFromStorage && userInfoFromStorage !== '{}') {
      try {
        const userData = JSON.parse(userInfoFromStorage);
        if (userData && (userData.id || userData.name)) {
          console.log('Using user info from localStorage:', userData);
          return renderDashboardByRole(userData.role);
        }
      } catch (e) {
        console.error('Error parsing user_info from localStorage:', e);
      }
    }
    
    // Final fallback - show loading
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2 text-muted">Loading user data...</p>
          <small className="text-muted">If this persists, please try logging in again.</small>
        </div>
      </div>
    );
  }

  // Helper function to render dashboard by role
  const renderDashboardByRole = (role) => {
    const roleStr = String(role || '').toLowerCase();
    console.log('Rendering dashboard for role:', role, 'normalized:', roleStr);
    
    switch (roleStr) {
      case 'admin':
        return <AdminDashboard />;
      case 'hr':
      case 'hr manager':
        return <HRDashboard />;
      case 'team':
      case 'tl':
      case 'team lead':
      case 'team leader':
        return <TeamDashboard />;
      case 'exec':
      case 'executive':
        return <ExecutiveDashboard />;
      case 'viewer':
        return <ViewerDashboard />;
      case 'employee':
      default:
        return <EmployeeDashboard />;
    }
  };

  // Get dashboard type from user permissions or role
  const getDashboardType = () => {
    // For Lead CRM users, use their role directly
    if (userType === 'lead_crm' && leadCrmUser) {
      const role = leadCrmUser.role;
      switch (role) {
        case 'ADMIN':
          return 'admin';
        case 'TL':
          return 'team';
        case 'EXEC':
          return 'executive';
        default:
          return 'employee';
      }
    }
    
    // For legacy users, check permissions
    if (currentUser.permissions) {
      try {
        const permissions = typeof currentUser.permissions === 'string' 
          ? JSON.parse(currentUser.permissions) 
          : currentUser.permissions;
        return permissions.dashboard || 'employee';
      } catch (error) {
        console.error('Error parsing permissions:', error);
        return 'employee';
      }
    }
    
    // Fallback based on role name
    const role = currentUser.role || currentUser.role_name || '';
    switch (role.toLowerCase()) {
      case 'system admin':
      case 'department head':
      case 'admin':
        return 'admin';
      case 'hr manager':
        return 'hr';
      case 'team lead':
      case 'tl':
        return 'team';
      case 'executive':
      case 'exec':
        return 'executive';
      case 'viewer':
        return 'viewer';
      default:
        return 'employee';
    }
  };

  const dashboardType = getDashboardType();
  console.log('Final dashboard type determined:', dashboardType);

  // Render appropriate dashboard based on role
  return renderDashboardByRole(dashboardType);
};

export default DashboardRouter;