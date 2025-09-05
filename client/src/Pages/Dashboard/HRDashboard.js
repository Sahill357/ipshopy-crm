import React, { useContext, useState, useEffect } from 'react';
import { ConfigContext } from '../../Context/ConfigContext';
import { Link, useNavigate } from 'react-router-dom';

const HRDashboard = () => {
  const { userInfo } = useContext(ConfigContext);
  const navigate = useNavigate();

  const quickActions = [
    { title: 'Employee Management', icon: 'ri-team-line', path: '/employees', color: 'primary' },
    { title: 'Recruitment', icon: 'ri-user-add-line', path: '/recruitment', color: 'success' },
    { title: 'Leave Management', icon: 'ri-calendar-check-line', path: '/leave-management', color: 'info' },
    { title: 'HR Reports', icon: 'ri-file-chart-line', path: '/hr-reports', color: 'warning' }
  ];

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="page-title-box d-sm-flex align-items-center justify-content-between">
            <h4 className="mb-sm-0">HR Dashboard</h4>
            <div className="page-title-right">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item">Dashboard</li>
                <li className="breadcrumb-item active">HR</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="row">
        <div className="col-12">
          <div className="alert alert-success d-flex align-items-center" role="alert">
            <i className="ri-user-heart-line me-2 fs-16"></i>
            <div>
              <strong>Welcome, {userInfo?.first_name || 'HR Manager'}!</strong> 
              Manage human resources, recruitment, and employee relations.
            </div>
          </div>
        </div>
      </div>

      {/* HR Stats */}
      <div className="row">
        <div className="col-xl-3 col-md-6">
          <div className="card card-animate">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="flex-grow-1 overflow-hidden">
                  <p className="text-uppercase fw-medium text-muted text-truncate mb-0">Total Employees</p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h4 className="fs-22 fw-semibold ff-secondary mb-4">247</h4>
                  <Link to="/employees" className="text-decoration-underline">View All</Link>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-primary-subtle rounded fs-3">
                    <i className="ri-team-line text-primary"></i>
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
                  <p className="text-uppercase fw-medium text-muted text-truncate mb-0">Open Positions</p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h4 className="fs-22 fw-semibold ff-secondary mb-4">12</h4>
                  <Link to="/job-postings" className="text-decoration-underline">Manage Jobs</Link>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-success-subtle rounded fs-3">
                    <i className="ri-briefcase-line text-success"></i>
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
                  <p className="text-uppercase fw-medium text-muted text-truncate mb-0">Pending Leaves</p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h4 className="fs-22 fw-semibold ff-secondary mb-4">8</h4>
                  <Link to="/leave-requests" className="text-decoration-underline">Review Requests</Link>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-warning-subtle rounded fs-3">
                    <i className="ri-calendar-line text-warning"></i>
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
                  <p className="text-uppercase fw-medium text-muted text-truncate mb-0">New Hires</p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h4 className="fs-22 fw-semibold ff-secondary mb-4">5</h4>
                  <Link to="/new-hires" className="text-decoration-underline">This Month</Link>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-info-subtle rounded fs-3">
                    <i className="ri-user-add-line text-info"></i>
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
              <h5 className="card-title mb-0">HR Quick Actions</h5>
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
    </div>
  );
};

export default HRDashboard;