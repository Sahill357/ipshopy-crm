import React, { useContext } from 'react';
import { ConfigContext } from '../../Context/ConfigContext';

const ViewerDashboard = () => {
  const { userInfo } = useContext(ConfigContext);

  const quickActions = [
    { title: 'View Reports', icon: 'ri-file-list-line', path: '/reports', color: 'info' },
    { title: 'View Analytics', icon: 'ri-bar-chart-line', path: '/analytics', color: 'primary' },
    { title: 'Export Data', icon: 'ri-download-line', path: '/export', color: 'success' },
    { title: 'Help & Support', icon: 'ri-question-line', path: '/support', color: 'warning' }
  ];

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="page-title-box d-sm-flex align-items-center justify-content-between">
            <h4 className="mb-sm-0">Viewer Dashboard</h4>
            <div className="page-title-right">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item">Dashboard</li>
                <li className="breadcrumb-item active">Viewer</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col-sm-6">
                  <div className="d-flex align-items-center">
                    <div className="avatar-sm me-3">
                      <div className="avatar-title bg-soft-primary text-primary rounded-circle fs-16">
                        <i className="ri-eye-line"></i>
                      </div>
                    </div>
                    <div>
                      <h5 className="fs-16 mb-1">Welcome back, {userInfo?.name || 'Viewer'}!</h5>
                      <p className="text-muted mb-0">Here's your read-only view of the system data</p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="text-sm-end">
                    <p className="text-muted mb-1">Role: <span className="fw-medium">Viewer</span></p>
                    <p className="text-muted mb-0">Access Level: <span className="fw-medium text-info">Read Only</span></p>
                  </div>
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
              <h6 className="card-title mb-0">Available Actions</h6>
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
                          className={`btn btn-${action.color} btn-sm`}
                          onClick={() => console.log(`Navigate to ${action.path}`)}
                        >
                          View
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

      {/* Recent Activity */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h6 className="card-title mb-0">Recent System Activity</h6>
            </div>
            <div className="card-body">
              <div className="text-center py-4">
                <i className="ri-file-list-3-line display-4 text-muted"></i>
                <h5 className="mt-3 text-muted">No Recent Activity</h5>
                <p className="text-muted">System activity will appear here when available.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewerDashboard;