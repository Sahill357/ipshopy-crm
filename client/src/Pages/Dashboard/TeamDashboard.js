import React, { useContext } from 'react';
import { ConfigContext } from '../../Context/ConfigContext';
import { useNavigate } from 'react-router-dom';

const TeamDashboard = () => {
  const { leadCrmUser } = useContext(ConfigContext);
  const navigate = useNavigate();

  const quickActions = [
    { title: 'Lead Assignments', icon: 'ri-file-upload-line', path: '/LeadAssignments', color: 'primary' },
    { title: 'My Team', icon: 'ri-team-line', path: '/MyTeam', color: 'success' },
    { title: 'Team Reports', icon: 'ri-bar-chart-line', path: '/team-reports', color: 'info' },
    { title: 'Performance', icon: 'ri-trophy-line', path: '/performance', color: 'warning' }
  ];

  return (
    <div className="main-content">
      <div className="page-content">
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="page-title-box d-sm-flex align-items-center justify-content-between">
            <h4 className="mb-sm-0">Team Lead Dashboard</h4>
            <div className="page-title-right">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item">Dashboard</li>
                <li className="breadcrumb-item active">Team Lead</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="row">
        <div className="col-12">
          <div className="alert alert-warning d-flex align-items-center" role="alert">
            <i className="ri-shield-user-line me-2 fs-16"></i>
            <div>
              <strong>Welcome, {leadCrmUser?.name || 'Team Lead'}!</strong> 
              Manage your team, import leads, and track performance.
            </div>
          </div>
        </div>
      </div>

      {/* Team Stats */}
      <div className="row">
        <div className="col-xl-3 col-md-6">
          <div className="card card-animate">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="flex-grow-1 overflow-hidden">
                  <p className="text-uppercase fw-medium text-muted text-truncate mb-0">Team Size</p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h4 className="fs-22 fw-semibold ff-secondary mb-4">12</h4>
                  <span className="text-muted">Team Members</span>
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
                  <p className="text-uppercase fw-medium text-muted text-truncate mb-0">Active Projects</p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h4 className="fs-22 fw-semibold ff-secondary mb-4">7</h4>
                  <span className="text-muted">In Progress</span>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-success-subtle rounded fs-3">
                    <i className="ri-task-line text-success"></i>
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
                  <p className="text-uppercase fw-medium text-muted text-truncate mb-0">Completion Rate</p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h4 className="fs-22 fw-semibold ff-secondary mb-4">94%</h4>
                  <span className="text-muted">This Month</span>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-warning-subtle rounded fs-3">
                    <i className="ri-trophy-line text-warning"></i>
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
                  <p className="text-uppercase fw-medium text-muted text-truncate mb-0">Team Performance</p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-success">Excellent</h4>
                  <span className="text-muted">Overall Rating</span>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-info-subtle rounded fs-3">
                    <i className="ri-star-line text-info"></i>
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
              <h5 className="card-title mb-0">Lead Management & Team Control</h5>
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
    </div></div>
  );
};

export default TeamDashboard;