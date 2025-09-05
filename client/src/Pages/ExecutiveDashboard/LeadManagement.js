import React, { useState, useEffect, useContext } from 'react';
import { ConfigContext } from '../../Context/ConfigContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const LeadManagement = () => {
  const { leadCrmApiURL, leadCrmUser } = useContext(ConfigContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const taskId = searchParams.get('taskId');

  const [task, setTask] = useState(null);
  const [leads, setLeads] = useState([]);
  const [statusSummary, setStatusSummary] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedLeads, setSelectedLeads] = useState([]);
  const [bulkStatus, setBulkStatus] = useState('');  
  const [showBulkUpdate, setShowBulkUpdate] = useState(false);
  const [dynamicColumns, setDynamicColumns] = useState([]);
  const [showAllColumns, setShowAllColumns] = useState(false);

  const statusOptions = [
    { value: 'INTERESTED', label: 'Interested', color: 'success' },
    { value: 'NOT_INTERESTED', label: 'Not Interested', color: 'danger' },
    { value: 'BUSY', label: 'Busy', color: 'warning' },
    { value: 'CALL_LATER', label: 'Call Later', color: 'info' },
    { value: 'INVALID', label: 'Invalid', color: 'dark' },
    { value: 'DO_NOT_DISTURB', label: 'Do Not Disturb', color: 'secondary' }
  ];

  useEffect(() => {
    if (leadCrmUser?.role === 'EXEC' && taskId) {
      fetchTaskDetails();
    }
  }, [leadCrmUser, taskId, currentPage, statusFilter]);

  // Get dynamic columns from leads data
  const getDynamicColumns = (leadsData) => {
    if (!leadsData || leadsData.length === 0) return [];
    
    const sampleLead = leadsData[0];
    if (!sampleLead.rawData) return [];
    
    return Object.keys(sampleLead.rawData).filter(key => 
      key && key.trim() !== '' && sampleLead.rawData[key] !== null && sampleLead.rawData[key] !== undefined
    );
  };

  const fetchTaskDetails = async () => {
    setIsLoading(true);
    try {
      let url = `${leadCrmApiURL}/tasks/${taskId}?page=${currentPage}&limit=50`;
      if (statusFilter !== 'all') {
        url += `&status=${statusFilter}`;
      }

      const response = await fetch(url, {
        credentials: 'include'
      });

      if (response.ok) {
        const data = await response.json();
        setTask(data.data.task);
        const leadsData = data.data.leads || [];
        setLeads(leadsData);
        setStatusSummary(data.data.statusSummary || []);
        setTotalPages(data.data.pagination.totalPages);
        
        // Set dynamic columns from the first lead's raw data
        const columns = getDynamicColumns(leadsData);
        setDynamicColumns(columns);
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to fetch task details');
        navigate('/TodaysAssignedTasks');
      }
    } catch (error) {
      console.error('Error fetching task details:', error);
      toast.error('Error fetching task details');
    } finally {
      setIsLoading(false);
    }
  };

  const updateLeadStatus = async (leadId, status, comment = '') => {
    try {
      const response = await fetch(`${leadCrmApiURL}/leads/${leadId}/status`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status, comment })
      });

      if (response.ok) {
        toast.success('Lead status updated successfully');
        fetchTaskDetails();
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to update lead status');
      }
    } catch (error) {
      console.error('Error updating lead status:', error);
      toast.error('Error updating lead status');
    }
  };

  const handleBulkUpdate = async () => {
    if (selectedLeads.length === 0 || !bulkStatus) {
      toast.warning('Please select leads and choose a status');
      return;
    }

    try {
      const updates = selectedLeads.map(leadId => ({
        leadId,
        status: bulkStatus,
        comment: `Bulk update to ${bulkStatus}`
      }));

      const response = await fetch(`${leadCrmApiURL}/leads/bulk-status`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ updates })
      });

      if (response.ok) {
        toast.success(`Successfully updated ${selectedLeads.length} leads`);
        setSelectedLeads([]);
        setBulkStatus('');
        setShowBulkUpdate(false);
        fetchTaskDetails();
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to update leads');
      }
    } catch (error) {
      console.error('Error updating leads:', error);
      toast.error('Error updating leads');
    }
  };

  const submitTask = async () => {
    try {
      const response = await fetch(`${leadCrmApiURL}/tasks/${taskId}/submit`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ note: 'Task completed by executive' })
      });

      if (response.ok) {
        toast.success('Task submitted successfully!');
        navigate('/TodaysAssignedTasks');
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to submit task');
      }
    } catch (error) {
      console.error('Error submitting task:', error);
      toast.error('Error submitting task');
    }
  };

  const getStatusBadge = (status) => {
    const statusData = statusOptions.find(s => s.value === status);
    if (statusData) {
      return `bg-${statusData.color}`;
    }
    return status === 'UNPROCESSED' ? 'bg-secondary' : 'bg-light text-dark';
  };

  const getStatusLabel = (status) => {
    const statusData = statusOptions.find(s => s.value === status);
    return statusData ? statusData.label : status;
  };

  const toggleLeadSelection = (leadId) => {
    setSelectedLeads(prev => 
      prev.includes(leadId) 
        ? prev.filter(id => id !== leadId)
        : [...prev, leadId]
    );
  };

  const selectAllLeads = () => {
    if (selectedLeads.length === leads.length) {
      setSelectedLeads([]);
    } else {
      setSelectedLeads(leads.map(lead => lead.id));
    }
  };

  if (leadCrmUser?.role !== 'EXEC') {
    return (
      <div className="alert alert-warning">
        <h4>Access Denied</h4>
        <p>This page is only accessible to Executives.</p>
      </div>
    );
  }

  if (!taskId) {
    return (
      <div className="alert alert-info">
        <h4>No Task Selected</h4>
        <p>Please select a task from your assigned tasks to manage leads.</p>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/TodaysAssignedTasks')}
        >
          Go to Assigned Tasks
        </button>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                <h4 className="mb-sm-0">Lead Management</h4>
                <div className="page-title-right">
                  <ol className="breadcrumb m-0">
                    <li className="breadcrumb-item">
                      <button 
                        className="btn btn-link p-0 text-decoration-none"
                        onClick={() => navigate('/TodaysAssignedTasks')}
                      >
                        Assigned Tasks
                      </button>
                    </li>
                    <li className="breadcrumb-item active">Lead Management</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {/* Task Information */}
          {task && (
            <div className="row">
              <div className="col-12">
                <div className="card">
                  <div className="card-header">
                    <h5 className="card-title mb-0">
                      <i className="ri-file-list-3-line me-2"></i>
                      {task.filename} - Part {task.part.index}
                    </h5>
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-8">
                        <p className="mb-2"><strong>From:</strong> {task.teamLeader}</p>
                        <p className="mb-2"><strong>Note:</strong> {task.note}</p>
                        <p className="mb-0"><strong>Assigned:</strong> {new Date(task.assignedAt).toLocaleString()}</p>
                      </div>
                      <div className="col-md-4">
                        <div className="text-end">
                          <span className={`badge ${task.status === 'PENDING' ? 'bg-warning' : task.status === 'IN_PROGRESS' ? 'bg-info' : 'bg-success'} fs-12 me-2`}>
                            {task.status.replace('_', ' ')}
                          </span>
                          {task.status === 'IN_PROGRESS' && (
                            <button 
                              className="btn btn-success btn-sm"
                              onClick={submitTask}
                            >
                              <i className="ri-check-line me-1"></i>
                              Submit Task
                            </button>
                          )}
                        </div>
                        <div className="mt-2">
                          <small className="text-muted">
                            Rows {task.part.rowStart} - {task.part.rowEnd} ({task.part.totalRows} leads)
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Status Summary */}
          {statusSummary.length > 0 && (
            <div className="row">
              <div className="col-12">
                <div className="card">
                  <div className="card-body">
                    <h6 className="card-title">Status Summary</h6>
                    <div className="row">
                      {statusSummary.map((status, index) => (
                        <div key={index} className="col-md-2 col-sm-4 col-6 mb-2">
                          <div className={`p-2 rounded text-center ${getStatusBadge(status.status)} text-white`}>
                            <div className="fw-bold">{status.count}</div>
                            <small>{getStatusLabel(status.status)}</small>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Filters and Actions */}
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex gap-2 align-items-center">
                      <select 
                        className="form-select"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        style={{ width: 'auto' }}
                      >
                        <option value="all">All Status</option>
                        <option value="UNPROCESSED">Unprocessed</option>
                        {statusOptions.map(status => (
                          <option key={status.value} value={status.value}>
                            {status.label}
                          </option>
                        ))}
                      </select>
                      {selectedLeads.length > 0 && (
                        <button 
                          className="btn btn-outline-primary"
                          onClick={() => setShowBulkUpdate(!showBulkUpdate)}
                        >
                          <i className="ri-edit-line me-1"></i>
                          Bulk Update ({selectedLeads.length})
                        </button>
                      )}
                    </div>
                    <div>
                      <button 
                        className="btn btn-primary"
                        onClick={fetchTaskDetails}
                      >
                        <i className="ri-refresh-line"></i>
                      </button>
                    </div>
                  </div>

                  {/* Bulk Update Section */}
                  {showBulkUpdate && (
                    <div className="mt-3 p-3 bg-light rounded">
                      <div className="row align-items-center">
                        <div className="col-md-6">
                          <select 
                            className="form-select"
                            value={bulkStatus}
                            onChange={(e) => setBulkStatus(e.target.value)}
                          >
                            <option value="">Select Status</option>
                            {statusOptions.map(status => (
                              <option key={status.value} value={status.value}>
                                {status.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="col-md-6">
                          <div className="d-flex gap-2">
                            <button 
                              className="btn btn-success"
                              onClick={handleBulkUpdate}
                              disabled={!bulkStatus}
                            >
                              Update {selectedLeads.length} Leads
                            </button>
                            <button 
                              className="btn btn-secondary"
                              onClick={() => {
                                setShowBulkUpdate(false);
                                setSelectedLeads([]);
                                setBulkStatus('');
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Leads Table */}
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-body">
                  {isLoading ? (
                    <div className="text-center py-4">
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </div>
                  ) : leads.length > 0 ? (
                    <>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="form-check">
                          <input 
                            className="form-check-input" 
                            type="checkbox" 
                            id="showAllColumns" 
                            checked={showAllColumns}
                            onChange={(e) => setShowAllColumns(e.target.checked)}
                          />
                          <label className="form-check-label" htmlFor="showAllColumns">
                            Show All Import Columns ({dynamicColumns.length} total)
                          </label>
                        </div>
                        <small className="text-muted">
                          {showAllColumns ? 'Showing all imported data columns' : 'Showing essential columns only'}
                        </small>
                      </div>
                      <div className="table-responsive">
                        <table className="table table-striped table-hover">
                          <thead>
                            <tr>
                              <th>
                                <input
                                  type="checkbox"
                                  checked={selectedLeads.length === leads.length && leads.length > 0}
                                  onChange={selectAllLeads}
                                />
                              </th>
                              <th>Row</th>
                              {!showAllColumns && (
                                <>
                                  <th>Name</th>
                                  <th>Email</th>
                                  <th>Phone</th>
                                  <th>Company</th>
                                </>
                              )}
                              {showAllColumns && dynamicColumns.map((column, index) => (
                                <th key={index} style={{ minWidth: '120px' }}>
                                  {column.length > 15 ? `${column.substring(0, 15)}...` : column}
                                </th>
                              ))}
                              <th>Status</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {leads.map((lead, index) => (
                              <tr key={lead.id}>
                                <td>
                                  <input
                                    type="checkbox"
                                    checked={selectedLeads.includes(lead.id)}
                                    onChange={() => toggleLeadSelection(lead.id)}
                                  />
                                </td>
                                <td>{lead.rowIndex}</td>
                                {!showAllColumns && (
                                  <>
                                    <td>{lead.primaryName || '-'}</td>
                                    <td>{lead.primaryEmail || '-'}</td>
                                    <td>{lead.primaryPhone || '-'}</td>
                                    <td>{lead.companyName || '-'}</td>
                                  </>
                                )}
                                {showAllColumns && dynamicColumns.map((column, colIndex) => (
                                  <td key={colIndex} title={lead.rawData[column]}>
                                    {lead.rawData[column] && lead.rawData[column].toString().length > 25 
                                      ? `${lead.rawData[column].toString().substring(0, 25)}...`
                                      : lead.rawData[column] || '-'
                                    }
                                  </td>
                                ))}
                                <td>
                                  <span className={`badge ${getStatusBadge(lead.currentStatus)}`}>
                                    {getStatusLabel(lead.currentStatus)}
                                  </span>
                                </td>
                                <td>
                                  {lead.currentStatus === 'UNPROCESSED' ? (
                                    <div className="dropdown">
                                      <button 
                                        className="btn btn-sm btn-outline-primary dropdown-toggle"
                                        data-bs-toggle="dropdown"
                                      >
                                        Update Status
                                      </button>
                                      <ul className="dropdown-menu">
                                        {statusOptions.map(status => (
                                          <li key={status.value}>
                                            <button 
                                              className="dropdown-item"
                                              onClick={() => updateLeadStatus(lead.id, status.value)}
                                            >
                                              <span className={`badge bg-${status.color} me-2`}></span>
                                              {status.label}
                                            </button>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  ) : (
                                    <button 
                                      className="btn btn-sm btn-outline-secondary"
                                      onClick={() => updateLeadStatus(lead.id, 'UNPROCESSED')}
                                    >
                                      Reset
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Pagination */}
                      {totalPages > 1 && (
                        <div className="d-flex justify-content-center mt-3">
                          <nav>
                            <ul className="pagination">
                              <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                <button 
                                  className="page-link"
                                  onClick={() => setCurrentPage(currentPage - 1)}
                                  disabled={currentPage === 1}
                                >
                                  Previous
                                </button>
                              </li>
                              {[...Array(totalPages)].map((_, i) => (
                                <li key={i + 1} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                                  <button 
                                    className="page-link"
                                    onClick={() => setCurrentPage(i + 1)}
                                  >
                                    {i + 1}
                                  </button>
                                </li>
                              ))}
                              <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                                <button 
                                  className="page-link"
                                  onClick={() => setCurrentPage(currentPage + 1)}
                                  disabled={currentPage === totalPages}
                                >
                                  Next
                                </button>
                              </li>
                            </ul>
                          </nav>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-center py-4">
                      <div className="avatar-md mx-auto mb-4">
                        <div className="avatar-title bg-primary-subtle text-primary rounded-circle fs-36">
                          <i className="ri-file-list-line"></i>
                        </div>
                      </div>
                      <h5 className="mb-3">No Leads Found</h5>
                      <p className="text-muted">
                        {statusFilter === 'all' 
                          ? "No leads available for this task."
                          : `No leads found with status: ${getStatusLabel(statusFilter)}`
                        }
                      </p>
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
};

export default LeadManagement;