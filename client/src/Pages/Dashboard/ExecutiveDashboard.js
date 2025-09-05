import React, { useState, useEffect, useContext } from 'react';
import { ConfigContext } from '../../Context/ConfigContext';
import { useNavigate } from 'react-router-dom';
import PageTitle from '../../Components/PageTitle';
import Swal from 'sweetalert2';

function ExecutiveDashboard() {
  const { leadCrmApiURL, leadCrmHeaders } = useContext(ConfigContext);
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({
    from: '',
    to: ''
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async (customDateRange = null) => {
    try {
      setLoading(true);
      
      const queryParams = new URLSearchParams();
      if (customDateRange?.from) queryParams.append('from', customDateRange.from);
      if (customDateRange?.to) queryParams.append('to', customDateRange.to);
      
      const response = await fetch(
        `${leadCrmApiURL}/dash/exec?${queryParams.toString()}`,
        {
          method: 'GET',
          headers: leadCrmHeaders,
          credentials: 'include'
        }
      );

      const data = await response.json();
      if (data.success) {
        setDashboardData(data.data);
      } else {
        Swal.fire('Error', data.message || 'Failed to fetch dashboard data', 'error');
      }
    } catch (error) {
      console.error('Dashboard fetch error:', error);
      Swal.fire('Error', 'Network error while fetching dashboard data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDateRangeChange = (e) => {
    const { name, value } = e.target;
    setDateRange(prev => ({ ...prev, [name]: value }));
  }

  const applyDateFilter = () => {
    fetchDashboardData(dateRange);
  }

  const clearDateFilter = () => {
    setDateRange({ from: '', to: '' });
    fetchDashboardData();
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'INTERESTED': return 'success';
      case 'NOT_INTERESTED': return 'danger';
      case 'BUSY': return 'warning';
      case 'CALL_LATER': return 'info';
      case 'INVALID': return 'secondary';
      case 'DO_NOT_DISTURB': return 'dark';
      case 'UNPROCESSED': return 'light';
      default: return 'light';
    }
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <PageTitle title="Executive Dashboard" primary="Lead CRM" />
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
              <div className="text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading dashboard data...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <PageTitle title="Executive Dashboard" primary="Lead CRM" />
            <div className="alert alert-warning" role="alert">
              No dashboard data available
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid">
          <PageTitle title="Executive Dashboard" primary="Lead CRM" />
          
          {/* Date Range Filter */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="card">
                <div className="card-body">
                  <div className="row align-items-center">
                    <div className="col-md-3">
                      <label className="form-label">From Date</label>
                      <input
                        type="date"
                        className="form-control"
                        name="from"
                        value={dateRange.from}
                        onChange={handleDateRangeChange}
                      />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label">To Date</label>
                      <input
                        type="date"
                        className="form-control"
                        name="to"
                        value={dateRange.to}
                        onChange={handleDateRangeChange}
                      />
                    </div>
                    <div className="col-md-3 align-self-end">
                      <button className="btn btn-primary me-2" onClick={applyDateFilter}>
                        Apply Filter
                      </button>
                      <button className="btn btn-secondary" onClick={clearDateFilter}>
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="card-title mb-0">Quick Actions</h5>
                </div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-xxl-3 col-sm-6">
                      <div className="card border-primary border-opacity-25">
                        <div className="card-body text-center">
                          <i className="ri-inbox-line display-6 text-primary"></i>
                          <h5 className="mt-3 mb-2">Assigned Tasks</h5>
                          <button 
                            onClick={() => navigate('/TodaysAssignedTasks')}
                            className="btn btn-primary btn-sm"
                          >
                            View Tasks
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-3 col-sm-6">
                      <div className="card border-success border-opacity-25">
                        <div className="card-body text-center">
                          <i className="ri-file-list-3-line display-6 text-success"></i>
                          <h5 className="mt-3 mb-2">Lead Management</h5>
                          <button 
                            onClick={() => navigate('/LeadManagement')}
                            className="btn btn-success btn-sm"
                          >
                            Manage Leads
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-3 col-sm-6">
                      <div className="card border-info border-opacity-25">
                        <div className="card-body text-center">
                          <i className="ri-bar-chart-line display-6 text-info"></i>
                          <h5 className="mt-3 mb-2">My Performance</h5>
                          <button 
                            onClick={() => navigate('/exec/dashboard')}
                            className="btn btn-info btn-sm"
                          >
                            View Stats
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-3 col-sm-6">
                      <div className="card border-warning border-opacity-25">
                        <div className="card-body text-center">
                          <i className="ri-user-line display-6 text-warning"></i>
                          <h5 className="mt-3 mb-2">My Profile</h5>
                          <button 
                            onClick={() => navigate('/UserProfile')}
                            className="btn btn-warning btn-sm"
                          >
                            View Profile
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Today's Processing Stats */}
          <div className="row">
            <div className="col-xl-2 col-md-4">
              <div className="card card-animate">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0">
                        Processed Today
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                        <span className="counter-value" data-target={dashboardData.todayStats.leadsProcessed}>
                          {dashboardData.todayStats.leadsProcessed}
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-primary-subtle rounded fs-3">
                        <i className="bx bx-task text-primary"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-2 col-md-4">
              <div className="card card-animate">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0">
                        Interested
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                        <span className="counter-value text-success" data-target={dashboardData.todayStats.interested}>
                          {dashboardData.todayStats.interested}
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-success-subtle rounded fs-3">
                        <i className="bx bx-like text-success"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-2 col-md-4">
              <div className="card card-animate">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0">
                        Not Interested
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                        <span className="counter-value text-danger" data-target={dashboardData.todayStats.notInterested}>
                          {dashboardData.todayStats.notInterested}
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-danger-subtle rounded fs-3">
                        <i className="bx bx-dislike text-danger"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-2 col-md-4">
              <div className="card card-animate">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0">
                        Busy
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                        <span className="counter-value text-warning" data-target={dashboardData.todayStats.busy}>
                          {dashboardData.todayStats.busy}
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-warning-subtle rounded fs-3">
                        <i className="bx bx-time text-warning"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-2 col-md-4">
              <div className="card card-animate">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0">
                        Call Later
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                        <span className="counter-value text-info" data-target={dashboardData.todayStats.callLater}>
                          {dashboardData.todayStats.callLater}
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-info-subtle rounded fs-3">
                        <i className="bx bx-phone text-info"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-2 col-md-4">
              <div className="card card-animate">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0">
                        Completion Rate
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                        <span className="counter-value" data-target={dashboardData.overallStats.completionRate}>
                          {dashboardData.overallStats.completionRate}%
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-secondary-subtle rounded fs-3">
                        <i className="bx bx-chart text-secondary"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Task Overview and Status Breakdown */}
          <div className="row">
            <div className="col-xl-4">
              <div className="card">
                <div className="card-header align-items-center d-flex">
                  <h4 className="card-title mb-0 flex-grow-1">Task Overview</h4>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-6">
                      <div className="text-center p-3 border rounded">
                        <h5 className="text-primary mb-1">{dashboardData.overallStats.pendingTasks}</h5>
                        <p className="text-muted mb-0 fs-13">Pending</p>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center p-3 border rounded">
                        <h5 className="text-warning mb-1">{dashboardData.overallStats.inProgressTasks}</h5>
                        <p className="text-muted mb-0 fs-13">In Progress</p>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center p-3 border rounded">
                        <h5 className="text-info mb-1">{dashboardData.overallStats.submittedTasks}</h5>
                        <p className="text-muted mb-0 fs-13">Submitted</p>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center p-3 border rounded">
                        <h5 className="text-success mb-1">{dashboardData.overallStats.completedTasks}</h5>
                        <p className="text-muted mb-0 fs-13">Completed</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="text-muted">Overall Progress</span>
                      <span className="fw-medium">
                        {dashboardData.overallStats.totalLeadsProcessed}/{dashboardData.overallStats.totalLeadsAssigned}
                      </span>
                    </div>
                    <div className="progress">
                      <div 
                        className="progress-bar bg-gradient" 
                        style={{ width: `${dashboardData.overallStats.completionRate}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-8">
              <div className="card">
                <div className="card-header align-items-center d-flex">
                  <h4 className="card-title mb-0 flex-grow-1">Lead Status Breakdown</h4>
                </div>
                <div className="card-body">
                  <div className="row">
                    {dashboardData.statusBreakdown.map((status, index) => (
                      <div key={index} className="col-md-4 col-sm-6 mb-3">
                        <div className="d-flex align-items-center p-3 border rounded">
                          <div className="flex-grow-1">
                            <h6 className="mb-1">
                              {status.status.replace('_', ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase())}
                            </h6>
                            <p className="text-muted mb-0">{status.percentage}% of total</p>
                          </div>
                          <div className="flex-shrink-0">
                            <span className={`badge bg-${getStatusColor(status.status)} fs-6`}>
                              {status.count}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Tasks */}
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-header align-items-center d-flex">
                  <h4 className="card-title mb-0 flex-grow-1">Recent Tasks</h4>
                  <div className="flex-shrink-0">
                    <button 
                      className="btn btn-primary btn-sm me-2"
                      onClick={() => navigate('/TodaysAssignedTasks')}
                    >
                      <i className="ri-inbox-line me-1"></i>
                      Assigned Tasks
                    </button>
                    <a href="/lead-crm/exec/tasks" className="btn btn-outline-primary btn-sm">
                      <i className="ri-task-line me-1"></i>
                      View All Tasks
                    </a>
                  </div>
                </div>
                <div className="card-body">
                  {dashboardData.recentTasks.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table table-borderless table-nowrap align-middle mb-0">
                        <thead className="table-light">
                          <tr>
                            <th scope="col">File Name</th>
                            <th scope="col">Team Leader</th>
                            <th scope="col">Total Leads</th>
                            <th scope="col">Progress</th>
                            <th scope="col">Status</th>
                            <th scope="col">Assigned</th>
                            <th scope="col">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {dashboardData.recentTasks.map((task, index) => (
                            <tr key={index}>
                              <td>
                                <div className="d-flex align-items-center">
                                  <i className="ri-file-text-line text-muted me-2"></i>
                                  <span>{task.filename}</span>
                                </div>
                              </td>
                              <td>{task.teamLeader}</td>
                              <td>{task.totalRows}</td>
                              <td>
                                <div className="d-flex align-items-center">
                                  <div className="progress progress-sm flex-grow-1">
                                    <div 
                                      className="progress-bar bg-success" 
                                      style={{ width: `${task.progress}%` }}
                                    ></div>
                                  </div>
                                  <span className="ms-2 text-muted">{task.progress}%</span>
                                </div>
                              </td>
                              <td>
                                <span className={`badge ${
                                  task.status === 'COMPLETED' ? 'bg-success' :
                                  task.status === 'SUBMITTED' ? 'bg-info' :
                                  task.status === 'IN_PROGRESS' ? 'bg-warning' :
                                  'bg-secondary'
                                }`}>
                                  {task.status.replace('_', ' ')}
                                </span>
                              </td>
                              <td>
                                <span className="text-muted">
                                  {new Date(task.assignedAt).toLocaleDateString()}
                                </span>
                              </td>
                              <td>
                                <div className="dropdown">
                                  <button 
                                    className="btn btn-soft-secondary btn-sm dropdown-toggle" 
                                    type="button" 
                                    data-bs-toggle="dropdown"
                                  >
                                    Actions
                                  </button>
                                  <ul className="dropdown-menu dropdown-menu-end">
                                    <li>
                                      <a className="dropdown-item" href={`/lead-crm/exec/task/${task.id}`}>
                                        <i className="ri-eye-line me-2"></i>View Details
                                      </a>
                                    </li>
                                    {task.status === 'PENDING' && (
                                      <li>
                                        <a className="dropdown-item" href={`/lead-crm/exec/task/${task.id}/process`}>
                                          <i className="ri-play-line me-2"></i>Start Processing
                                        </a>
                                      </li>
                                    )}
                                    {task.status === 'IN_PROGRESS' && (
                                      <li>
                                        <a className="dropdown-item" href={`/lead-crm/exec/task/${task.id}/process`}>
                                          <i className="ri-edit-line me-2"></i>Continue Processing
                                        </a>
                                      </li>
                                    )}
                                  </ul>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center text-muted py-4">
                      <i className="ri-task-line fs-1 mb-2"></i>
                      <p>No tasks assigned yet</p>
                      <p className="text-muted">Tasks will appear here when assigned by your Team Leader</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExecutiveDashboard;
