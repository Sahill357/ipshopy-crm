import React, { useState, useEffect, useContext } from 'react';
import { ConfigContext } from '../../Context/ConfigContext';
import PageTitle from '../../Components/PageTitle';
import Swal from 'sweetalert2';

function AdminDashboard() {
  const { leadCrmApiURL, leadCrmHeaders } = useContext(ConfigContext);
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
      
      console.log('Fetching dashboard data from:', `${leadCrmApiURL}/dash/admin?${queryParams.toString()}`);
      
      const response = await fetch(
        `${leadCrmApiURL}/dash/admin?${queryParams.toString()}`,
        {
          method: 'GET',
          headers: leadCrmHeaders,
          credentials: 'include'
        }
      );

      console.log('Dashboard API response status:', response.status);
      
      const data = await response.json();
      console.log('Dashboard API response data:', data);
      
      if (data.success) {
        setDashboardData(data.data);
      } else {
        console.error('Dashboard API error:', data.message);
        Swal.fire('Error', data.message || 'Failed to fetch dashboard data', 'error');
      }
    } catch (error) {
      console.error('Dashboard fetch error:', error);
      Swal.fire('Error', 'Network error while fetching dashboard data: ' + error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDateRangeChange = (e) => {
    const { name, value } = e.target;
    setDateRange(prev => ({ ...prev, [name]: value }));
  };

  const applyDateFilter = () => {
    fetchDashboardData(dateRange);
  };

  const clearDateFilter = () => {
    setDateRange({ from: '', to: '' });
    fetchDashboardData();
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <PageTitle title="Admin Dashboard" primary="Lead CRM" />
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
            <PageTitle title="Admin Dashboard" primary="Lead CRM" />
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
          <PageTitle title="Admin Dashboard" primary="Lead CRM" />
          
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

          {/* System Stats Cards */}
          <div className="row">
            <div className="col-xl-3 col-md-6">
              <div className="card card-animate">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0">
                        Active Team Leaders
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                        <span className="counter-value" data-target={dashboardData.systemStats.active_team_leaders}>
                          {dashboardData.systemStats.active_team_leaders}
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-success-subtle rounded fs-3">
                        <i className="bx bx-user-check text-success"></i>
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
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0">
                        Active Executives
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                        <span className="counter-value" data-target={dashboardData.systemStats.active_executives}>
                          {dashboardData.systemStats.active_executives}
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-info-subtle rounded fs-3">
                        <i className="bx bx-user text-info"></i>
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
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0">
                        Leads Processed Today
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                        <span className="counter-value" data-target={dashboardData.todayActivity.leads_processed_today}>
                          {dashboardData.todayActivity.leads_processed_today}
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-warning-subtle rounded fs-3">
                        <i className="bx bx-task text-warning"></i>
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
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0">
                        Inactive Users
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                        <span className="counter-value text-danger" data-target={dashboardData.systemStats.inactive_users}>
                          {dashboardData.systemStats.inactive_users}
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-danger-subtle rounded fs-3">
                        <i className="bx bx-user-x text-danger"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Today's Activity */}
          <div className="row">
            <div className="col-xl-8">
              <div className="card">
                <div className="card-header align-items-center d-flex">
                  <h4 className="card-title mb-0 flex-grow-1">Team Leaders Overview</h4>
                </div>
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-striped table-nowrap align-middle mb-0">
                      <thead>
                        <tr>
                          <th scope="col">Team Leader</th>
                          <th scope="col">Team Size</th>
                          <th scope="col">Total Imports</th>
                          <th scope="col">Imports Today</th>
                          <th scope="col">Tasks Assigned</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dashboardData.teamLeadersOverview.map((tl, index) => (
                          <tr key={index}>
                            <td>
                              <div className="d-flex align-items-center">
                                <div className="avatar-xs me-3">
                                  <span className="avatar-title rounded-circle bg-primary-subtle text-primary">
                                    {tl.name.charAt(0).toUpperCase()}
                                  </span>
                                </div>
                                <div>
                                  <h6 className="mb-0">{tl.name}</h6>
                                  <p className="text-muted mb-0">{tl.email}</p>
                                </div>
                              </div>
                            </td>
                            <td>{tl.teamSize}</td>
                            <td>{tl.totalImports}</td>
                            <td>
                              <span className={`badge ${tl.importsToday > 0 ? 'bg-success' : 'bg-secondary'}`}>
                                {tl.importsToday}
                              </span>
                            </td>
                            <td>{tl.totalTasksAssigned}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-4">
              {/* Status Breakdown */}
              <div className="card">
                <div className="card-header align-items-center d-flex">
                  <h4 className="card-title mb-0 flex-grow-1">Lead Status Breakdown</h4>
                </div>
                <div className="card-body">
                  {dashboardData.statusBreakdown.map((status, index) => (
                    <div key={index} className="d-flex align-items-center mb-3">
                      <div className="flex-grow-1">
                        <p className="text-muted mb-0">{status.status.replace('_', ' ')}</p>
                      </div>
                      <div className="flex-shrink-0">
                        <h5 className="text-muted mb-0">{status.count}</h5>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Security Alerts */}
              <div className="card">
                <div className="card-header align-items-center d-flex">
                  <h4 className="card-title mb-0 flex-grow-1">Security Alerts</h4>
                </div>
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <div className="flex-grow-1">
                      <p className="text-muted mb-0">Failed Login Attempts</p>
                    </div>
                    <div className="flex-shrink-0">
                      <span className={`badge ${dashboardData.securityAlerts.accounts_with_failed_attempts > 0 ? 'bg-warning' : 'bg-success'}`}>
                        {dashboardData.securityAlerts.accounts_with_failed_attempts}
                      </span>
                    </div>
                  </div>
                  <div className="d-flex align-items-center mb-3">
                    <div className="flex-grow-1">
                      <p className="text-muted mb-0">Locked Accounts</p>
                    </div>
                    <div className="flex-shrink-0">
                      <span className={`badge ${dashboardData.securityAlerts.locked_accounts > 0 ? 'bg-danger' : 'bg-success'}`}>
                        {dashboardData.securityAlerts.locked_accounts}
                      </span>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1">
                      <p className="text-muted mb-0">Logins Today</p>
                    </div>
                    <div className="flex-shrink-0">
                      <span className="badge bg-info">
                        {dashboardData.securityAlerts.logins_today}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-header align-items-center d-flex">
                  <h4 className="card-title mb-0 flex-grow-1">Recent Activity</h4>
                </div>
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-borderless table-nowrap align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th scope="col">Action</th>
                          <th scope="col">Target</th>
                          <th scope="col">User</th>
                          <th scope="col">Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dashboardData.recentActivity.map((activity, index) => (
                          <tr key={index}>
                            <td>
                              <span className="badge bg-light text-dark">
                                {activity.action.replace('_', ' ')}
                              </span>
                            </td>
                            <td>
                              <span className="text-muted">
                                {activity.targetType}: {activity.targetId}
                              </span>
                            </td>
                            <td>{activity.actorName || 'System'}</td>
                            <td>
                              <span className="text-muted">
                                {new Date(activity.createdAt).toLocaleString()}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
