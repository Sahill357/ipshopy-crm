import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { ConfigContext } from '../../Context/ConfigContext';

function SignUP() {
  const { apiURL } = useContext(ConfigContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', username: '', password: '', confirmPassword: '', phone: '', roleId: ''
  });
  
  const [roles, setRoles] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const response = await axios.get(`${apiURL}User/admin/roles`);
      if (response.data.success) setRoles(response.data.data);
    } catch (error) {
      toast.error('Failed to load roles');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.roleId) newErrors.roleId = 'Role selection is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      const response = await axios.post(`${apiURL}User/admin/register`, {
        firstName: formData.firstName, lastName: formData.lastName, email: formData.email,
        username: formData.username, password: formData.password, phone: formData.phone || null,
        roleId: parseInt(formData.roleId)
      });
      
      if (response.data.success) {
        toast.success('Registration successful! You can now login.');
        navigate('/Login');
      } else {
        toast.error(response.data.message || 'Registration failed');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper pt-5">
      <div className="auth-one-bg-position auth-one-bg">
        <div className="bg-overlay"></div>
      </div>
      
      <div className="auth-page-content">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="text-center mt-sm-5 mb-4 text-white-50">
                <div className="d-inline-block auth-logo">
                  <img src="assets/images/car7-Logo.png" alt="" height="80" />
                </div>
                <p className="mt-3 fs-15 fw-medium">System Admin Registration</p>
              </div>
            </div>
          </div>
          
          <div className="row justify-content-center">
            <div className="col-md-10 col-lg-8 col-xl-6">
              <div className="card mt-4">
                <div className="card-body p-4">
                  <div className="text-center mt-2">
                    <h5 className="text-primary">System Administrator Registration</h5>
                    <p className="text-muted">Register as System Administrator</p>
                    <div className="alert alert-info">
                      <i className="ri-information-line me-2"></i>
                      Only System Administrators can register. Employees will be managed through the admin dashboard.
                    </div>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="mt-4">
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">First Name <span className="text-danger">*</span></label>
                        <input type="text" className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                          name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="First name" required />
                        {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Last Name <span className="text-danger">*</span></label>
                        <input type="text" className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                          name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Last name" required />
                        {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label">Email <span className="text-danger">*</span></label>
                      <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        name="email" value={formData.email} onChange={handleInputChange} placeholder="Email address" required />
                      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                    
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Username <span className="text-danger">*</span></label>
                        <input type="text" className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                          name="username" value={formData.username} onChange={handleInputChange} placeholder="Username" required />
                        {errors.username && <div className="invalid-feedback">{errors.username}</div>}
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Phone</label>
                        <input type="tel" className="form-control" name="phone" value={formData.phone} 
                          onChange={handleInputChange} placeholder="Phone number" />
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label">Role <span className="text-danger">*</span></label>
                      <select className={`form-select ${errors.roleId ? 'is-invalid' : ''}`} 
                        name="roleId" value={formData.roleId} onChange={handleInputChange} required>
                        <option value="">Select Role</option>
                        {roles.map(role => (
                          <option key={role.role_id} value={role.role_id}>{role.role_name} - {role.role_description}</option>
                        ))}
                      </select>
                      {errors.roleId && <div className="invalid-feedback">{errors.roleId}</div>}
                      <div className="form-text">
                        <i className="ri-information-line me-1"></i>
                        Only System Admin role is available for registration. Employee roles will be assigned through the admin dashboard.
                      </div>
                    </div>
                    
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Password <span className="text-danger">*</span></label>
                        <div className="position-relative">
                          <input type={showPassword ? 'text' : 'password'} 
                            className={`form-control pe-5 ${errors.password ? 'is-invalid' : ''}`}
                            name="password" value={formData.password} onChange={handleInputChange} 
                            placeholder="Password" required />
                          <button type="button" className="btn btn-link position-absolute end-0 top-0" 
                            onClick={() => setShowPassword(!showPassword)}>
                            <i className={`ri-${showPassword ? 'eye-off' : 'eye'}-fill`}></i>
                          </button>
                          {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                        </div>
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Confirm Password <span className="text-danger">*</span></label>
                        <input type="password" className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                          name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} 
                          placeholder="Confirm password" required />
                        {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
                      </div>
                    </div>
                    
                    <button type="submit" className="btn btn-secondary w-100 mt-3" disabled={isLoading}>
                      {isLoading ? 'Creating System Admin Account...' : 'Register System Admin'}
                    </button>
                    
                    <div className="mt-4 text-center">
                      <p className="mb-0">Already have an account? {' '}
                        <button type="button" className="btn btn-link p-0 text-primary" onClick={() => navigate('/Login')}>Sign In</button>
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUP;