import React, { useState, useEffect, useContext } from 'react';
import { ConfigContext } from '../../Context/ConfigContext';
import PageTitle from '../../Components/PageTitle';
import Swal from 'sweetalert2';

function TeamLeaderDashboard() {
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
      
      const response = await fetch(
        `${leadCrmApiURL}/dash/tl?${queryParams.toString()}`,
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
      <div className="main-content\">
        <div className="page-content\">
          <div className="container-fluid\">
            <PageTitle title="Team Leader Dashboard\" primary="Lead CRM\" />
            <div className="d-flex justify-content-center align-items-center\" style={{ minHeight: '400px' }}>
              <div className="text-center\">
                <div className="spinner-border text-primary\" role="status\">
                  <span className="visually-hidden\">Loading...</span>
                </div>
                <p className="mt-2\">Loading dashboard data...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="main-content\">
        <div className="page-content\">
          <div className="container-fluid\">
            <PageTitle title="Team Leader Dashboard\" primary="Lead CRM\" />
            <div className="alert alert-warning\" role="alert\">
              No dashboard data available
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content\">
      <div className="page-content\">
        <div className="container-fluid\">
          <PageTitle title="Team Leader Dashboard\" primary="Lead CRM\" />
          
          {/* Date Range Filter */}
          <div className="row mb-4\">
            <div className="col-12\">
              <div className="card\">
                <div className="card-body\">
                  <div className="row align-items-center\">
                    <div className="col-md-3\">
                      <label className="form-label\">From Date</label>
                      <input
                        type="date\"
                        className="form-control\"
                        name="from\"
                        value={dateRange.from}
                        onChange={handleDateRangeChange}
                      />
                    </div>
                    <div className="col-md-3\">
                      <label className="form-label\">To Date</label>
                      <input
                        type="date\"
                        className="form-control\"
                        name="to\"
                        value={dateRange.to}
                        onChange={handleDateRangeChange}
                      />
                    </div>
                    <div className="col-md-3 align-self-end\">
                      <button className="btn btn-primary me-2\" onClick={applyDateFilter}>
                        Apply Filter
                      </button>
                      <button className="btn btn-secondary\" onClick={clearDateFilter}>
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Metrics Cards */}
          <div className="row\">
            <div className="col-xl-3 col-md-6\">
              <div className="card card-animate\">
                <div className="card-body\">
                  <div className="d-flex align-items-center\">
                    <div className="flex-grow-1 overflow-hidden\">
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0\">
                        Leads Imported Today
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4\">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4\">
                        <span className="counter-value\" data-target={dashboardData.importStats.leadsImportedToday}>
                          {dashboardData.importStats.leadsImportedToday || 0}
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0\">
                      <span className="avatar-title bg-success-subtle rounded fs-3\">
                        <i className="bx bx-import text-success\"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6\">
              <div className="card card-animate\">
                <div className="card-body\">
                  <div className="d-flex align-items-center\">
                    <div className="flex-grow-1 overflow-hidden\">
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0\">
                        Tasks Assigned Today
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4\">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4\">
                        <span className="counter-value\" data-target={dashboardData.taskStats.tasksAssignedToday}>
                          {dashboardData.taskStats.tasksAssignedToday}
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0\">
                      <span className="avatar-title bg-info-subtle rounded fs-3\">
                        <i className="bx bx-task text-info\"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6\">
              <div className="card card-animate\">
                <div className="card-body\">
                  <div className="d-flex align-items-center\">
                    <div className="flex-grow-1 overflow-hidden\">
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0\">
                        Total Lead Imports
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4\">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4\">
                        <span className="counter-value\" data-target={dashboardData.importStats.totalImports}>
                          {dashboardData.importStats.totalImports}
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0\">
                      <span className="avatar-title bg-warning-subtle rounded fs-3\">
                        <i className="bx bx-file text-warning\"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6\">
              <div className="card card-animate\">
                <div className="card-body\">
                  <div className="d-flex align-items-center\">
                    <div className="flex-grow-1 overflow-hidden\">
                      <p className="text-uppercase fw-medium text-muted text-truncate mb-0\">
                        Pending Tasks
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4\">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4\">
                        <span className="counter-value text-warning\" data-target={dashboardData.taskStats.pendingTasks}>
                          {dashboardData.taskStats.pendingTasks}
                        </span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0\">
                      <span className="avatar-title bg-danger-subtle rounded fs-3\">
                        <i className="bx bx-time text-danger\"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Team Performance and Status Breakdown */}
          <div className="row\">
            <div className="col-xl-8\">
              <div className="card\">
                <div className="card-header align-items-center d-flex\">
                  <h4 className="card-title mb-0 flex-grow-1\">Team Performance</h4>
                </div>
                <div className="card-body\">
                  <div className="table-responsive\">
                    <table className="table table-striped table-nowrap align-middle mb-0\">
                      <thead>
                        <tr>
                          <th scope="col\">Executive</th>
                          <th scope="col\">Total Tasks</th>
                          <th scope="col\">Completed</th>
                          <th scope="col\">Completion Rate</th>
                          <th scope="col\">Processed Today</th>
                          <th scope="col\">Interested Today</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dashboardData.teamPerformance.map((exec, index) => (
                          <tr key={index}>
                            <td>
                              <div className="d-flex align-items-center\">
                                <div className="avatar-xs me-3\">
                                  <span className="avatar-title rounded-circle bg-primary-subtle text-primary\">
                                    {exec.name.charAt(0).toUpperCase()}
                                  </span>
                                </div>
                                <div>
                                  <h6 className="mb-0\">{exec.name}</h6>
                                  <p className="text-muted mb-0\">{exec.email}</p>
                                </div>
                              </div>
                            </td>
                            <td>{exec.totalTasksAssigned}</td>
                            <td>{exec.completedTasks}</td>
                            <td>
                              <div className="d-flex align-items-center\">
                                <div className="progress progress-sm flex-grow-1\">
                                  <div 
                                    className="progress-bar bg-success\" 
                                    style={{ width: `${exec.completionRate}%` }}
                                  ></div>
                                </div>
                                <span className="ms-2 text-muted\">{exec.completionRate}%</span>
                              </div>
                            </td>
                            <td>
                              <span className={`badge ${exec.leadsProcessedToday > 0 ? 'bg-success' : 'bg-secondary'}`}>
                                {exec.leadsProcessedToday}
                              </span>
                            </td>
                            <td>
                              <span className={`badge ${exec.interestedToday > 0 ? 'bg-primary' : 'bg-light text-muted'}`}>
                                {exec.interestedToday}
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

            <div className="col-xl-4\">
              {/* Task Status Overview */}
              <div className="card\">
                <div className="card-header align-items-center d-flex\">
                  <h4 className="card-title mb-0 flex-grow-1\">Task Status Overview</h4>
                </div>
                <div className="card-body\">
                  <div className="row g-3\">
                    <div className="col-6\">
                      <div className="text-center p-3 border rounded\">
                        <h5 className="text-primary mb-1\">{dashboardData.taskStats.inProgressTasks}</h5>
                        <p className="text-muted mb-0 fs-13\">In Progress</p>
                      </div>
                    </div>
                    <div className="col-6\">
                      <div className="text-center p-3 border rounded\">
                        <h5 className="text-success mb-1\">{dashboardData.taskStats.submittedTasks}</h5>
                        <p className="text-muted mb-0 fs-13\">Submitted</p>
                      </div>
                    </div>
                    <div className="col-6\">
                      <div className="text-center p-3 border rounded\">
                        <h5 className="text-info mb-1\">{dashboardData.taskStats.completedTasks}</h5>
                        <p className="text-muted mb-0 fs-13\">Completed</p>
                      </div>
                    </div>
                    <div className="col-6\">
                      <div className="text-center p-3 border rounded\">
                        <h5 className="text-muted mb-1\">{dashboardData.taskStats.totalTasksAssigned}</h5>
                        <p className="text-muted mb-0 fs-13\">Total</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Today's Status Breakdown */}
              <div className="card\">
                <div className="card-header align-items-center d-flex\">
                  <h4 className="card-title mb-0 flex-grow-1\">Today's Processing</h4>
                </div>
                <div className="card-body\">
                  {dashboardData.teamStatusBreakdown.length > 0 ? (
                    dashboardData.teamStatusBreakdown.map((status, index) => (
                      <div key={index} className="d-flex align-items-center mb-3\">
                        <div className="flex-grow-1\">
                          <p className="text-muted mb-0\">
                            {status.status.replace('_', ' ').toLowerCase().replace(/\\b\\w/g, l => l.toUpperCase())}
                          </p>
                        </div>
                        <div className="flex-shrink-0\">
                          <h5 className="text-muted mb-0\">{status.count}</h5>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-muted\">
                      <i className="ri-file-list-line fs-1 mb-2\"></i>
                      <p>No processing activity today</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Recent Imports */}
          <div className="row\">
            <div className="col-12\">
              <div className="card\">
                <div className="card-header align-items-center d-flex\">
                  <h4 className="card-title mb-0 flex-grow-1\">Recent Lead Imports</h4>
                  <div className="flex-shrink-0\">
                    <a href="/lead-crm/tl/import\" className="btn btn-primary btn-sm\">
                      <i className="ri-upload-line me-1\"></i>
                      Import New Leads
                    </a>
                  </div>
                </div>
                <div className="card-body\">
                  {dashboardData.recentImports.length > 0 ? (
                    <div className="table-responsive\">
                      <table className="table table-borderless table-nowrap align-middle mb-0\">
                        <thead className="table-light\">
                          <tr>
                            <th scope="col\">File Name</th>
                            <th scope="col\">Total Leads</th>
                            <th scope="col\">Parts Created</th>
                            <th scope="col\">Status</th>
                            <th scope="col\">Imported At</th>
                            <th scope="col\">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {dashboardData.recentImports.map((batch, index) => (
                            <tr key={index}>
                              <td>
                                <div className="d-flex align-items-center\">
                                  <i className="ri-file-text-line text-muted me-2\"></i>
                                  <span>{batch.filename}</span>
                                </div>
                              </td>
                              <td>{batch.totalRows}</td>
                              <td>
                                <span className={`badge ${batch.partsCount > 0 ? 'bg-info' : 'bg-secondary'}`}>
                                  {batch.partsCount}
                                </span>
                              </td>
                              <td>
                                <span className={`badge ${
                                  batch.status === 'COMPLETED' ? 'bg-success' :
                                  batch.status === 'PROCESSING' ? 'bg-warning' :
                                  batch.status === 'FAILED' ? 'bg-danger' : 'bg-secondary'
                                }`}>
                                  {batch.status}
                                </span>
                              </td>
                              <td>
                                <span className="text-muted\">
                                  {new Date(batch.importedAt).toLocaleString()}
                                </span>
                              </td>
                              <td>
                                <div className="dropdown\">
                                  <button 
                                    className="btn btn-soft-secondary btn-sm dropdown-toggle\" 
                                    type="button\" 
                                    data-bs-toggle="dropdown\"
                                  >
                                    Actions
                                  </button>
                                  <ul className="dropdown-menu dropdown-menu-end\">
                                    <li>
                                      <a className="dropdown-item\" href={`/lead-crm/tl/batch/${batch.id}`}>
                                        <i className="ri-eye-line me-2\"></i>View Details
                                      </a>
                                    </li>
                                    {batch.partsCount === 0 && (
                                      <li>
                                        <a className="dropdown-item\" href={`/lead-crm/tl/split/${batch.id}`}>
                                          <i className="ri-scissors-line me-2\"></i>Split File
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
                    <div className="text-center text-muted py-4\">
                      <i className="ri-file-upload-line fs-1 mb-2\"></i>
                      <p>No lead imports yet</p>
                      <a href="/lead-crm/tl/import\" className="btn btn-primary\">
                        Import Your First Batch
                      </a>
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

export default TeamLeaderDashboard;