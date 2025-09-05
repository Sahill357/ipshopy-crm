import React, { useContext, useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import withRouter from "../../Utils/withRouter";
import { ConfigContext } from "../../Context/ConfigContext";

const Login = () => {
  const context = useContext(ConfigContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [authStep, setAuthStep] = useState('email'); // 'email' | 'password' | 'set-password'
  const [userInfo, setUserInfo] = useState(null);
  
  // All hooks must be called before any conditional returns
  useEffect(() => {
    setErrorMessage("");
  }, [email, password]);
  
  // Debug logging - always log what we have
  console.log('=== Login Component Debug ===');
  console.log('Context exists:', !!context);
  console.log('Context value:', context);
  console.log('Window location:', window.location.href);
  console.log('============================');
  
  // Simplified rendering - always show something
  if (!context) {
    console.error('❌ ConfigContext is null or undefined');
    return (
      <div style={{ padding: '20px', textAlign: 'center', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
        <h2>🔄 Loading Application</h2>
        <p>ConfigContext is not available</p>
        <button onClick={() => window.location.reload()}>Refresh Page</button>
      </div>
    );
  }
  
  // Show a basic debug screen first
  const debugMode = !context.leadCrmApiURL || !context.handleLeadCrmLogin;
  
  if (debugMode) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
        <h2>🔧 Debug Mode - Login Component</h2>
        <div style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3>Context Debug Info:</h3>
          <pre>{JSON.stringify({
            hasContext: !!context,
            leadCrmApiURL: context?.leadCrmApiURL,
            hasHandleLeadCrmLogin: !!context?.handleLeadCrmLogin,
            isInitialized: context?.isInitialized,
            contextKeys: context ? Object.keys(context) : 'No context'
          }, null, 2)}</pre>
        </div>
        <button 
          style={{ marginTop: '20px', padding: '10px 20px', fontSize: '16px' }}
          onClick={() => window.location.reload()}
        >
          Refresh Page
        </button>
      </div>
    );
  }
  
  const { leadCrmApiURL, handleLeadCrmLogin } = context;

  const togglePassword = () => {
    setShowPassword((prevState) => !prevState);
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const handleRememberMeChange = (event) => {
    setRememberMe(event.target.checked);
  };

  const handleEmailSubmit = async (event) => {
    event.preventDefault();
    
    if (!email.trim()) {
      setErrorMessage("Please enter your email address");
      return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage("Please enter a valid email address");
      return;
    }
    
    setIsLoading(true);
    setErrorMessage("");
    
    try {
      const response = await fetch(`${leadCrmApiURL}/auth/check-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ email })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setUserInfo(data.data.user);
        
        if (data.data.hasPassword) {
          // User exists with password - show password field
          setAuthStep('password');
        } else {
          // User exists but no password set - redirect to set password
          navigate('/SetPassword', {
            state: {
              email: email,
              userData: data.data.user
            }
          });
        }
      } else {
        // User not found
        setErrorMessage(data.message || "No user found with this email address. Please check your email or contact your administrator.");
      }
    } catch (error) {
      console.error("Email check error:", error);
      setErrorMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    
    if (!password.trim()) {
      setErrorMessage("Please enter your password");
      return;
    }
    
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch(`${leadCrmApiURL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          email: email,
          password: password
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        const userData = data.data.user;
        const redirectPath = data.data.redirectTo;
        
        // Store authentication data using Lead CRM handler
        handleLeadCrmLogin(userData, redirectPath);
        
        // Clear form
        setEmail("");
        setPassword("");
        setAuthStep('email');
        
        // Navigate to the redirect path or dashboard
        navigate(redirectPath || '/dashboard');
      } else {
        if (response.status === 423) {
          setErrorMessage(data.message || "Account is locked due to multiple failed login attempts.");
        } else if (response.status === 403) {
          setErrorMessage(data.message || "Account is deactivated.");
        } else {
          setErrorMessage(data.message || "Invalid password. Please try again.");
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        setErrorMessage("Network error. Please check your connection and try again.");
      } else {
        setErrorMessage("An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleBackToEmail = () => {
    setAuthStep('email');
    setPassword("");
    setErrorMessage("");
    setUserInfo(null);
  };

  return (
    <>
      <div className="auth-page-wrapper pt-5">
        <div className="auth-one-bg-position auth-one-bg" id="auth-particles">
          <div className="bg-overlay"></div>
          <div className="shape">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              version="1.1"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 1440 120"
            >
              <path d="M 0,36 C 144,53.6 432,123.2 720,124 C 1008,124.8 1296,56.8 1440,40L1440 140L0 140z"></path>
            </svg>
          </div>
        </div>
      </div>
      
      <div className="auth-page-content">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="text-center mt-sm-5 mb-4 text-white-50">
                <div className="d-inline-block auth-logo">
                  <img src="assets/images/car7-Logo.png" alt="" height="80" />
                </div>
                <p className="mt-3 fs-15 fw-medium">Lead CRM - Email First Login</p>
              </div>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6 col-xl-5">
              <div className="card mt-4">
                <div className="card-body p-4">
                  <div className="text-center mt-2">
                    {authStep === 'email' ? (
                      <>
                        <h5 className="text-primary">Welcome!</h5>
                        <p className="text-muted">
                          Enter your email address to continue
                        </p>
                      </>
                    ) : (
                      <>
                        <h5 className="text-primary">Welcome {userInfo?.name}!</h5>
                        <p className="text-muted">
                          Enter your password to sign in
                        </p>
                      </>
                    )}
                  </div>

                  <div className="p-2 mt-4">
                    {authStep === 'email' ? (
                      <form onSubmit={handleEmailSubmit}>
                        <div className="mb-3">
                          <label htmlFor="email" className="form-label">
                            Email Address
                          </label>
                          <input
                            type="email"
                            className="form-control"
                            id="email"
                            name="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={handleEmailChange}
                            autoComplete="email"
                            autoFocus
                            required
                          />
                        </div>
                        
                        {errorMessage && (
                          <div className="alert alert-danger" role="alert">
                            {errorMessage}
                          </div>
                        )}
                        
                        <div className="mt-4">
                          <button
                            className="btn btn-success w-100"
                            type="submit"
                            disabled={isLoading}
                          >
                            {isLoading ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                Checking...
                              </>
                            ) : (
                              'Continue'
                            )}
                          </button>
                        </div>
                      </form>
                    ) : (
                      <form onSubmit={handlePasswordSubmit}>
                        <div className="mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <button
                              type="button"
                              className="btn btn-link p-0 me-2"
                              onClick={handleBackToEmail}
                            >
                              <i className="ri-arrow-left-line"></i>
                            </button>
                            <small className="text-muted">{email}</small>
                          </div>
                          
                          <label className="form-label" htmlFor="password-input">
                            Password
                          </label>
                          <div className="position-relative auth-pass-inputgroup">
                            <input
                              type={showPassword ? 'text' : 'password'}
                              className="form-control pe-5 password-input"
                              placeholder="Enter your password"
                              id="password-input"
                              value={password}
                              onChange={handlePasswordChange}
                              autoComplete="current-password"
                              autoFocus
                              required
                            />
                            <button
                              className="btn btn-link position-absolute end-0 top-0 text-decoration-none text-muted password-addon"
                              type="button"
                              onClick={togglePassword}
                            >
                              <i className={`ri-${showPassword ? 'eye-off' : 'eye'}-fill align-middle`}></i>
                            </button>
                          </div>
                        </div>
                        
                        {errorMessage && (
                          <div className="alert alert-danger" role="alert">
                            {errorMessage}
                          </div>
                        )}
                        
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={rememberMe}
                            id="auth-remember-check"
                            onChange={handleRememberMeChange}
                          />
                          <label className="form-check-label" htmlFor="auth-remember-check">
                            Remember me
                          </label>
                        </div>
                        
                        <div className="mt-4">
                          <button
                            className="btn btn-success w-100"
                            type="submit"
                            disabled={isLoading}
                          >
                            {isLoading ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                Signing In...
                              </>
                            ) : (
                              'Sign In'
                            )}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </div>
              
              
            </div>
          </div>
        </div>
      </div>
      
      <footer className="footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="text-center">
                <p className="mb-0 text-muted">
                  &copy; Lead CRM System. Developed by Ipshopy Team
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default withRouter(Login);