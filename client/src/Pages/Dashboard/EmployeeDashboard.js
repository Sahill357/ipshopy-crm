import React, { useContext, useState, useEffect } from 'react';
import { ConfigContext } from '../../Context/ConfigContext';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const EmployeeDashboard = () => {
  const { userInfo, apiURL } = useContext(ConfigContext);
  const navigate = useNavigate();
  const [employeeData, setEmployeeData] = useState({
    profile: {},
    recentActivities: [],
    leaveBalance: 0,
    upcomingEvents: []
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchEmployeeData();
  }, []);

  const fetchEmployeeData = async () => {
    try {
      setIsLoading(true);
      // Fetch employee profile and dashboard data
      const response = await axios.get(`${apiURL}User/employee/dashboard`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      
      if (response.data.success) {
        setEmployeeData(response.data.data);
      }
    } catch (error) {
      console.error('Employee dashboard data fetch error:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  const quickActions = [
    { title: 'My Profile', icon: 'ri-user-line', path: '/my-profile', color: 'primary' },
    { title: 'View Reports', icon: 'ri-file-list-line', path: '/my-reports', color: 'info' },
    { title: 'Update Documents', icon: 'ri-file-upload-line', path: '/my-documents', color: 'success' },
    { title: 'Contact HR', icon: 'ri-customer-service-2-line', path: '/contact-hr', color: 'warning' }
  ];

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '60vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="page-title-box d-sm-flex align-items-center justify-content-between">
            <h4 className="mb-sm-0">Employee Dashboard</h4>
            <div className="page-title-right">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item">Dashboard</li>
                <li className="breadcrumb-item active">Employee</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="row">
        <div className="col-12">
          <div className="alert alert-info d-flex align-items-center" role="alert">
            <i className="ri-user-smile-line me-2 fs-16"></i>
            <div>
              <strong>Welcome, {userInfo?.first_name || 'Employee'}!</strong> 
              Access your personal information, reports, and company resources.
            </div>
          </div>
        </div>
      </div>

      {/* Employee Stats */}
      <div className="row">
        <div className="col-xl-3 col-md-6">
          <div className="card card-animate">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="flex-grow-1 overflow-hidden">
                  <p className="text-uppercase fw-medium text-muted text-truncate mb-0">Employee ID</p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                    {userInfo?.employee_code || 'N/A'}
                  </h4>
                  <span className="text-muted">Your ID</span>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-primary-subtle rounded fs-3">
                    <i className="ri-user-line text-primary"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card card-animate">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="flex-grow-1 overflow-hidden">
                  <p className="text-uppercase fw-medium text-muted text-truncate mb-0">Department</p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h6 className="fs-16 fw-semibold ff-secondary mb-2">
                    {employeeData.profile?.department_title || 'Not Assigned'}
                  </h6>
                  <span className="text-muted">Current Dept</span>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-success-subtle rounded fs-3">
                    <i className="ri-building-line text-success"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card card-animate">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="flex-grow-1 overflow-hidden">
                  <p className="text-uppercase fw-medium text-muted text-truncate mb-0">Role</p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h6 className="fs-16 fw-semibold ff-secondary mb-2">
                    {userInfo?.role || 'Employee'}
                  </h6>
                  <span className="text-muted">Your Role</span>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-warning-subtle rounded fs-3">
                    <i className="ri-medal-line text-warning"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card card-animate">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="flex-grow-1 overflow-hidden">
                  <p className="text-uppercase fw-medium text-muted text-truncate mb-0">Status</p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h6 className="fs-16 fw-semibold ff-secondary mb-2 text-success">
                    Active
                  </h6>
                  <span className="text-muted">Account Status</span>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-info-subtle rounded fs-3">
                    <i className="ri-check-line text-info"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Quick Actions</h5>
            </div>
            <div className="card-body">
              <div className="row">
                {quickActions.map((action, index) => (
                  <div key={index} className="col-xxl-3 col-sm-6">
                    <div className={`card border-${action.color} border-opacity-25`}>
                      <div className="card-body text-center">
                        <i className={`${action.icon} display-6 text-${action.color}`}></i>
                        <h5 className="mt-3 mb-2">{action.title}</h5>
                        <button 
                          onClick={() => navigate(action.path)}
                          className={`btn btn-${action.color} btn-sm`}
                        >
                          Access Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="row">
        <div className="col-lg-8">
          <div className="card">
            <div className="card-header d-flex align-items-center">
              <h5 className="card-title flex-grow-1 mb-0">Personal Information</h5>
              <Link to="/my-profile" className="btn btn-primary btn-sm">Update Profile</Link>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label text-muted">Full Name</label>
                    <p className="form-control-plaintext">{userInfo?.first_name} {userInfo?.last_name}</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label text-muted">Email Address</label>
                    <p className="form-control-plaintext">{userInfo?.email}</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label text-muted">Phone Number</label>
                    <p className="form-control-plaintext">{userInfo?.phone || 'Not provided'}</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label text-muted">Joining Date</label>
                    <p className="form-control-plaintext">
                      {userInfo?.joining_date ? new Date(userInfo.joining_date).toLocaleDateString() : 'Not available'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Account Summary</h5>
            </div>
            <div className="card-body">
              <div className="text-center">
                <div className="avatar-lg mx-auto mb-3">
                  <span className="avatar-title rounded-circle bg-primary text-white fs-2">
                    {userInfo?.first_name?.charAt(0) || 'E'}
                  </span>
                </div>
                <h5 className="mb-1">{userInfo?.first_name} {userInfo?.last_name}</h5>
                <p className="text-muted mb-3">{userInfo?.role}</p>
                
                <div className="row text-center">
                  <div className="col-6">
                    <div className="border-end">
                      <p className="text-muted mb-1">Employee ID</p>
                      <h6 className="mb-0">{userInfo?.employee_code}</h6>
                    </div>
                  </div>
                  <div className="col-6">
                    <p className="text-muted mb-1">Status</p>
                    <span className="badge badge-soft-success">Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="card">
            <div className="card-header">
              <h6 className="card-title mb-0">Recent Activities</h6>
            </div>
            <div className="card-body">
              {employeeData.recentActivities?.length > 0 ? (
                <div className="timeline">
                  {employeeData.recentActivities.map((activity, index) => (
                    <div key={index} className="timeline-item">
                      <div className="timeline-marker"></div>
                      <div className="timeline-content">
                        <p className="mb-0 text-muted">{activity.description}</p>
                        <small className="text-muted">{new Date(activity.created_at).toLocaleString()}</small>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-3">
                  <i className="ri-time-line display-4 text-muted"></i>
                  <p className="text-muted">No recent activities</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;