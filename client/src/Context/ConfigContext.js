import React, { createContext, useEffect, useState } from "react";

export const ConfigContext = createContext();

export const ConfigProvider = ({ children }) => {
  
  const [apiURL, setAPIURL] = useState("http://localhost:3188/");
  const [leadCrmApiURL, setLeadCrmApiURL] = useState("http://localhost:3188/api/v1");
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [refreshToken, setRefreshToken] = useState(localStorage.getItem("refreshToken"));
  const [companyId, setCompanyId] = useState(localStorage.getItem("company_id"));
  const [userId, setUserId] = useState(localStorage.getItem("user_id"));
  const [adminId, setAdminId] = useState(localStorage.getItem("admin_id"));
  const [userRole, setUserRole] = useState(localStorage.getItem("user_role"));
  const [permissions, setPermissions] = useState(JSON.parse(localStorage.getItem("permissions") || '{}'));
  const [userType, setUserType] = useState(localStorage.getItem("user_type") || 'legacy'); // 'admin', 'lead_crm', or 'legacy'
  const [userInfo, setUserInfo] = useState(() => {
    const stored = localStorage.getItem("user_info");
    return stored && stored !== '{}' ? JSON.parse(stored) : null;
  });
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Lead CRM specific state
  const [leadCrmUser, setLeadCrmUser] = useState(() => {
    const stored = localStorage.getItem("lead_crm_user");
    return stored && stored !== 'null' ? JSON.parse(stored) : null;
  });
  const [isLeadCrmAuthenticated, setIsLeadCrmAuthenticated] = useState(() => {
    const token = localStorage.getItem("lead_crm_token");
    const user = localStorage.getItem("lead_crm_user");
    return !!(token && user && user !== 'null');
  });
  
  const [apiHeaderJSON, setHeaderJSON] = useState({
    token: `${token}`,
    "Content-Type": "application/json",
    company_id: companyId,
    user_id: userId,
    admin_id: adminId
  });
  
  const [apiHeaderFile, setHeaderFile] = useState({
    token: `${token}`, 
    "Content-Type": "multipart/form-data", 
    company_id: companyId, 
    user_id: userId,
    admin_id: adminId
  });
  
  // Lead CRM API headers - cookies are used for authentication, not Bearer tokens
  const [leadCrmHeaders, setLeadCrmHeaders] = useState({
    "Content-Type": "application/json"
  });

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
    
    // Lead CRM uses cookies for authentication, not Bearer tokens in headers
    // Headers are kept simple for Lead CRM API calls
    setLeadCrmHeaders({
      "Content-Type": "application/json"
    });
    
    // Check if leadCrmUser has UUID instead of database ID and refresh if needed
    const checkAndRefreshUserData = async () => {
      if (isLeadCrmAuthenticated && leadCrmUser && leadCrmUser.id) {
        const isUUID = typeof leadCrmUser.id === 'string' && leadCrmUser.id.includes('-');
        if (isUUID) {
          console.log('Detected UUID in user data, refreshing from server...');
          try {
            const response = await fetch(`${leadCrmApiURL}/auth/me`, {
              credentials: 'include',
              headers: { 'Content-Type': 'application/json' }
            });
            
            if (response.ok) {
              const userData = await response.json();
              if (userData.success && userData.data && userData.data.user) {
                const correctedUser = {
                  id: userData.data.user.id, // This should now be the database ID
                  uuid: userData.data.user.uuid,
                  name: userData.data.user.name,
                  email: userData.data.user.email,
                  role: userData.data.user.role
                };
                
                console.log('Updated user data with correct ID:', correctedUser);
                setLeadCrmUser(correctedUser);
                localStorage.setItem("lead_crm_user", JSON.stringify(correctedUser));
              }
            }
          } catch (error) {
            console.error('Failed to refresh user data:', error);
          }
        }
      }
    };
    
    checkAndRefreshUserData();
    
    // Mark as initialized
    setIsInitialized(true);
    console.log('ConfigContext initialized successfully');
  }, [leadCrmApiURL, isLeadCrmAuthenticated, leadCrmUser]);

  // Check if user has specific permission
  const hasPermission = (permission) => {
    if (userRole === 'System Admin') return true;
    return permissions[permission] === true;
  };

  // Check if user has any of the specified roles
  const hasRole = (roles) => {
    if (Array.isArray(roles)) {
      return roles.includes(userRole) || userRole === 'System Admin';
    }
    return userRole === roles || userRole === 'System Admin';
  };

  // Handle Lead CRM login
  const handleLeadCrmLogin = (userData, redirectTo) => {
    const user = {
      id: userData.id,
      name: userData.name,
      email: userData.email,
      role: userData.role
    };
    
    setLeadCrmUser(user);
    setIsLeadCrmAuthenticated(true);
    setUserType('lead_crm');
    setUserInfo(user); // Also set userInfo for DashboardRouter compatibility
    
    localStorage.setItem("lead_crm_user", JSON.stringify(user));
    localStorage.setItem("user_type", "lead_crm");
    localStorage.setItem("lead_crm_token", "authenticated"); // Set authentication flag
    localStorage.setItem("user_info", JSON.stringify(user)); // For DashboardRouter
    
    // Update headers with the auth cookie (handled by browser)
    setLeadCrmHeaders({
      "Content-Type": "application/json"
    });
    
    return redirectTo;
  };

  // Handle admin login
  const handleUpdateLogin = (data) => {
    if (data.adminId) {
      // Admin login
      setToken(data.token);
      setRefreshToken(data.refreshToken);
      setAdminId(data.adminId);
      setUserRole(data.role);
      setPermissions(data.permissions || {});
      setUserType('admin');
      setUserInfo({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        username: data.username,
        phone: data.phone
      });
      
      localStorage.setItem("token", data.token);
      localStorage.setItem("refreshToken", data.refreshToken);
      localStorage.setItem("admin_id", data.adminId);
      localStorage.setItem("user_role", data.role);
      localStorage.setItem("permissions", JSON.stringify(data.permissions || {}));
      localStorage.setItem("user_type", "admin");
      localStorage.setItem("user_info", JSON.stringify({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        username: data.username,
        phone: data.phone
      }));
    } else {
      // Legacy login
      setToken(data.token);
      setCompanyId(data.company_id);
      setUserId(data.company_user_id);
      setUserType('legacy');
      
      localStorage.setItem("token", data.token);
      localStorage.setItem("company_id", data.company_id);
      localStorage.setItem("user_id", data.company_user_id);
      localStorage.setItem("user_type", "legacy");
    }
  };

  // Handle logout
  const handleLogout = async () => {
    // If Lead CRM user, call logout endpoint
    if (isLeadCrmAuthenticated) {
      try {
        await fetch(`${leadCrmApiURL}/auth/logout`, {
          method: 'POST',
          credentials: 'include'
        });
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
    
    // Clear all state
    setToken(null);
    setRefreshToken(null);
    setCompanyId(null);
    setUserId(null);
    setAdminId(null);
    setUserRole(null);
    setPermissions({});
    setUserType('legacy');
    setUserInfo({});
    setLeadCrmUser(null);
    setIsLeadCrmAuthenticated(false);
    
    // Clear localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("company_id");
    localStorage.removeItem("user_id");
    localStorage.removeItem("admin_id");
    localStorage.removeItem("user_role");
    localStorage.removeItem("permissions");
    localStorage.removeItem("user_type");
    localStorage.removeItem("user_info");
    localStorage.removeItem("lead_crm_user");
    localStorage.removeItem("lead_crm_token");
    
    // Reset headers
    setLeadCrmHeaders({
      "Content-Type": "application/json"
    });
  };

  // Get current user based on authentication type
  const getCurrentUser = () => {
    if (isLeadCrmAuthenticated && leadCrmUser) {
      return leadCrmUser;
    }
    if (userType === 'admin' && userInfo) {
      return {
        name: `${userInfo.firstName} ${userInfo.lastName}`,
        email: userInfo.email,
        role: userRole
      };
    }
    return null;
  };

  // Check if user is authenticated
  const isAuthenticated = () => {
    return isLeadCrmAuthenticated || !!token;
  };

  const placeHolderImageURL = "http://142.93.209.237:3188/public/placeholder_category.jpeg";

  var vals = {
    apiURL,
    setAPIURL,
    leadCrmApiURL,
    setLeadCrmApiURL,
    token,
    setToken,
    refreshToken,
    setRefreshToken,
    companyId,
    userId,
    adminId,
    userRole,
    permissions,
    userType,
    userInfo,
    leadCrmUser,
    isLeadCrmAuthenticated,
    isInitialized,
    handleUpdateLogin,
    handleLeadCrmLogin,
    handleLogout,
    hasPermission,
    hasRole,
    getCurrentUser,
    isAuthenticated,
    placeHolderImageURL,
    apiHeaderJSON,
    apiHeaderFile,
    leadCrmHeaders,
  };
  
  return (
    <ConfigContext.Provider value={vals}>
      {console.log('🚀 ConfigProvider rendering with values:', {
        leadCrmApiURL: vals.leadCrmApiURL,
        hasHandleLeadCrmLogin: !!vals.handleLeadCrmLogin,
        isInitialized: vals.isInitialized
      })}
      {children}
    </ConfigContext.Provider>
  );
};
