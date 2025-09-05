import './App.css';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom"
import Page404 from './Layout/Page404';
import {ConfigProvider} from '../src/Context/ConfigContext'
import React from 'react';

import routes from './Routes/Routes'
import AppLayout from './Layout/AppLayout';
import Login from './Pages/LoginPage/Login';
import SignUP from './Pages/LoginPage/SignUP';
import SetPassword from './Pages/LoginPage/SetPassword';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('🚨 React Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', textAlign: 'center', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
          <h1>🚨 Something went wrong</h1>
          <p>The application encountered an error and could not render properly.</p>
          <pre style={{ background: '#fff', padding: '10px', borderRadius: '4px', textAlign: 'left', maxWidth: '600px', margin: '20px auto', overflow: 'auto' }}>
            {this.state.error && this.state.error.toString()}
          </pre>
          <button onClick={() => window.location.reload()} style={{ padding: '10px 20px', fontSize: '16px' }}>
            Refresh Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  console.log('🚀 App component is rendering');
  
  // Force logout function for debugging
  window.forceLogout = () => {
    console.log('🚀 Force logout initiated');
    localStorage.clear();
    window.location.reload();
  };
  
  var mRoutes = [];
  // Check for both legacy token and Lead CRM authentication
  const legacyToken = localStorage.getItem('token');
  const leadCrmToken = localStorage.getItem('lead_crm_token');
  const leadCrmUser = localStorage.getItem('lead_crm_user');
  const userType = localStorage.getItem('user_type');
  
  console.log('🔍 Authentication check:', {
    legacyToken: !!legacyToken,
    leadCrmToken: !!leadCrmToken,
    leadCrmUser: !!leadCrmUser,
    userType: userType,
    leadCrmUserValue: leadCrmUser,
    leadCrmTokenValue: leadCrmToken
  });
  
  // More strict authentication check - require valid token AND user data
  const isAuthenticated = (legacyToken && legacyToken !== '') || 
                         (leadCrmToken && leadCrmToken !== '' && leadCrmToken !== 'null' && 
                          leadCrmUser && leadCrmUser !== 'null' && leadCrmUser !== '{}');
  
  console.log('🔐 Is authenticated:', isAuthenticated);
  
  // If visiting /Login specifically and user has stale data, clear it
  if (window.location.pathname === '/Login' && !isAuthenticated) {
    console.log('🧹 Cleaning up stale authentication data');
    localStorage.removeItem('lead_crm_user');
    localStorage.removeItem('lead_crm_token');
    localStorage.removeItem('user_type');
    localStorage.removeItem('user_info');
  }
  
  if(isAuthenticated){
    console.log('📱 Setting up authenticated routes');
    mRoutes = [
      {
        path: "/",
        element: <AppLayout />,
        errorElement: <Page404 />,
        children: routes
      }
    ];
  } else {
    console.log('🔑 Setting up login routes');
    mRoutes = [
      { path: '/Login', element: <Login /> },
      { path: '/SignUp', element: <SignUP /> },
      { path: '/SetPassword', element: <SetPassword /> },
      { path: '/', element: <Login /> },
      { path: '*', element: <Login /> }
    ];
  }
  
  console.log('🗺️ Routes configured:', mRoutes.length, 'routes');
  
  const router = createBrowserRouter(mRoutes);
  
  return (
    <ErrorBoundary>
      <ConfigProvider>
        <div style={{ minHeight: '100vh' }}>
          {console.log('📦 App rendering with ConfigProvider')}
          <RouterProvider router={router} />
          <ToastContainer />
        </div>
      </ConfigProvider>
    </ErrorBoundary>
  );
}

export default App;
