import React, { useState, useContext } from 'react';
import { ConfigContext } from '../../Context/ConfigContext';
import { toast } from 'react-toastify';

const AddEmployee = () => {
  const { leadCrmApiURL, leadCrmHeaders } = useContext(ConfigContext);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'EXEC', // Default to Executive
    phone: '',
    department: '',
    designation: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [showEmployeeList, setShowEmployeeList] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error('Employee name is required');
      return false;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Valid email address is required');
      return false;
    }
    if (!formData.role) {
      toast.error('Role selection is required');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    try {
      const response = await fetch(`${leadCrmApiURL}/admin/employees`, {
        method: 'POST',
        headers: {
          ...leadCrmHeaders,
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (data.success) {
        toast.success(`${formData.role} employee added successfully! They will receive an email to set their password.`);
        setFormData({
          name: '',
          email: '',
          role: 'EXEC',
          phone: '',
          department: '',
          designation: ''
        });
        // Refresh employee list if showing
        if (showEmployeeList) {
          fetchEmployees();
        }
      } else {
        toast.error(data.message || 'Failed to add employee');
      }
    } catch (error) {
      console.error('Error adding employee:', error);
      toast.error('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await fetch(`${leadCrmApiURL}/admin/employees`, {
        method: 'GET',
        headers: leadCrmHeaders,
        credentials: 'include'
      });
      
      const data = await response.json();
      
      if (data.success) {
        setEmployees(data.data);
      } else {
        toast.error('Failed to fetch employees');
      }
    } catch (error) {
      console.error('Error fetching employees:', error);
      toast.error('Failed to load employee list');
    }
  };

  const toggleEmployeeList = async () => {
    if (!showEmployeeList) {
      await fetchEmployees();
    }
    setShowEmployeeList(!showEmployeeList);
  };

  const getRoleBadge = (role) => {
    const badges = {
      'ADMIN': 'badge bg-danger',
      'TL': 'badge bg-warning',
      'EXEC': 'badge bg-info'
    };
    return badges[role] || 'badge bg-secondary';
  };

  const getStatusBadge = (hasPassword) => {
    return hasPassword 
      ? <span className="badge bg-success">Active</span>
      : <span className="badge bg-warning">Pending Setup</span>;
  };

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                <h4 className="mb-sm-0">Employee Management</h4>
                <div className="page-title-right">
                  <ol className="breadcrumb m-0">
                    <li className="breadcrumb-item"><a href="javascript: void(0);">Dashboard</a></li>
                    <li className="breadcrumb-item active">Add Employee</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-8">
              <div className="card">
            <div className="card-header">
              <h4 className="card-title mb-0">Add New Employee</h4>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label">
                        Full Name <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter employee full name"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">
                        Email Address <span className="text-danger">*</span>
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="employee@company.com"
                        required
                      />
                      <div className="form-text">
                        Employee will receive an email to set their password
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="role" className="form-label">
                        Role <span className="text-danger">*</span>
                      </label>
                      <select
                        className="form-select"
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="EXEC">Executive</option>
                        <option value="TL">Team Leader</option>
                      </select>
                      <div className="form-text">
                        Team Leaders can import leads and assign tasks. Executives process assigned leads.
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="phone" className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        className="form-control"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                  
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="department" className="form-label">Department</label>
                      <input
                        type="text"
                        className="form-control"
                        id="department"
                        name="department"
                        value={formData.department}
                        onChange={handleInputChange}
                        placeholder="Sales, Marketing, Support, etc."
                      />
                    </div>
                  </div>
                  
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="designation" className="form-label">Designation</label>
                      <input
                        type="text"
                        className="form-control"
                        id="designation"
                        name="designation"
                        value={formData.designation}
                        onChange={handleInputChange}
                        placeholder="Senior Executive, Lead Manager, etc."
                      />
                    </div>
                  </div>
                </div>
                
                <div className="d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Adding Employee...
                      </>
                    ) : (
                      'Add Employee'
                    )}
                  </button>
                  
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={toggleEmployeeList}
                  >
                    {showEmployeeList ? 'Hide' : 'View'} Employee List
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        
        <div className="col-lg-4">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">📋 Instructions</h5>
            </div>
            <div className="card-body">
              <div className="alert alert-info">
                <h6 className="alert-heading">How it works:</h6>
                <hr />
                <ol className="mb-0">
                  <li>Add employee details and select their role</li>
                  <li>They visit the login page with their email</li>
                  <li>System detects no password and shows "Set Password" flow</li>
                  <li>After setting password, they can login normally</li>
                </ol>
              </div>
              
              <div className="mt-3">
                <h6>Role Permissions:</h6>
                <ul className="list-unstyled">
                  <li><span className="badge bg-warning me-2">TL</span> Team Leader: Import leads, assign tasks</li>
                  <li><span className="badge bg-info me-2">EXEC</span> Executive: Process assigned leads</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showEmployeeList && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h4 className="card-title mb-0">Employee List</h4>
              </div>
              <div className="card-body">
                {employees.length === 0 ? (
                  <div className="text-center py-4">
                    <i className="ri-team-line display-4 text-muted"></i>
                    <p className="text-muted mt-2">No employees added yet</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>Status</th>
                          <th>Department</th>
                          <th>Added Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {employees.map((employee, index) => (
                          <tr key={employee.id || index}>
                            <td>
                              <div className="d-flex align-items-center">
                                <div className="avatar-sm me-3">
                                  <div className="avatar-title rounded-circle bg-primary">
                                    {employee.name.charAt(0).toUpperCase()}
                                  </div>
                                </div>
                                {employee.name}
                              </div>
                            </td>
                            <td>{employee.email}</td>
                            <td>
                              <span className={getRoleBadge(employee.role)}>
                                {employee.role}
                              </span>
                            </td>
                            <td>{getStatusBadge(employee.has_password)}</td>
                            <td>{employee.department || '-'}</td>
                            <td>{new Date(employee.created_at).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}              </div>
            </div>
          </div>
        </div>
      )}
        </div>
      </div>
    </div>
  );
};

export default AddEmployee;