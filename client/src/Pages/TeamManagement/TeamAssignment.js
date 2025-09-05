import React, { useState, useEffect, useContext } from 'react';
import { ConfigContext } from '../../Context/ConfigContext';
import { toast } from 'react-toastify';

const TeamAssignment = () => {
  const { leadCrmApiURL, leadCrmUser } = useContext(ConfigContext);
  const [teamLeaders, setTeamLeaders] = useState([]);
  const [executives, setExecutives] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [selectedTL, setSelectedTL] = useState('');
  const [selectedExecutives, setSelectedExecutives] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchTeamData();
  }, []);

  const fetchTeamData = async () => {
    setIsLoading(true);
    try {
      // Fetch team leaders
      const tlResponse = await fetch(`${leadCrmApiURL}/employees/role/TL`, {
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      // Fetch executives
      const execResponse = await fetch(`${leadCrmApiURL}/employees/role/EXEC`, {
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      // Fetch existing assignments
      const assignResponse = await fetch(`${leadCrmApiURL}/team-assignments`, {
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (tlResponse.ok && execResponse.ok && assignResponse.ok) {
        const tlData = await tlResponse.json();
        const execData = await execResponse.json();
        const assignData = await assignResponse.json();

        console.log('Team Leaders:', tlData);
        console.log('Executives:', execData);
        console.log('Assignments:', assignData);

        setTeamLeaders(tlData.data || []);
        setExecutives(execData.data || []);
        setAssignments(assignData.data || []);
      } else {
        // Handle specific error responses
        if (!tlResponse.ok) {
          const tlError = await tlResponse.text();
          console.error('Team Leaders fetch error:', tlError);
        }
        if (!execResponse.ok) {
          const execError = await execResponse.text();
          console.error('Executives fetch error:', execError);
        }
        if (!assignResponse.ok) {
          const assignError = await assignResponse.text();
          console.error('Assignments fetch error:', assignError);
        }
        toast.error('Failed to load team data. Please check console for details.');
      }
    } catch (error) {
      console.error('Error fetching team data:', error);
      toast.error(`Error loading team data: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAssignExecutives = async () => {
    if (!selectedTL || selectedExecutives.length === 0) {
      toast.warning('Please select a team leader and at least one executive');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${leadCrmApiURL}/team-assignments`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          teamLeaderId: selectedTL,
          executiveIds: selectedExecutives,
          assignedBy: leadCrmUser.id
        })
      });

      if (response.ok) {
        toast.success('Executives assigned successfully');
        setSelectedTL('');
        setSelectedExecutives([]);
        fetchTeamData(); // Refresh data
      } else {
        const error = await response.json();
        toast.error(error.message || 'Failed to assign executives');
      }
    } catch (error) {
      console.error('Error assigning executives:', error);
      toast.error('Error assigning executives');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveAssignment = async (assignmentId) => {
    if (!window.confirm('Are you sure you want to remove this assignment?')) return;

    try {
      const response = await fetch(`${leadCrmApiURL}/team-assignments/${assignmentId}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (response.ok) {
        toast.success('Assignment removed successfully');
        fetchTeamData();
      } else {
        toast.error('Failed to remove assignment');
      }
    } catch (error) {
      console.error('Error removing assignment:', error);
      toast.error('Error removing assignment');
    }
  };

  const getAssignedExecutives = (teamLeaderId) => {
    return assignments.filter(assignment => assignment.team_leader_id === teamLeaderId);
  };

  const getUnassignedExecutives = () => {
    const assignedExecIds = assignments.map(assignment => assignment.executive_id);
    return executives.filter(exec => !assignedExecIds.includes(exec.id));
  };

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
    <div className="main-content">
    <div className="page-content">
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="page-title-box d-sm-flex align-items-center justify-content-between">
            <h4 className="mb-sm-0">Team Assignment Management</h4>
            <div className="page-title-right">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item">Dashboard</li>
                <li className="breadcrumb-item">Team Management</li>
                <li className="breadcrumb-item active">Assignments</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Assignment Form */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">
                <i className="ri-team-line me-2"></i>
                Assign Executives to Team Leaders
              </h5>
              <p className="text-muted mb-0">Build teams by assigning executives to team leaders</p>
            </div>
            <div className="card-body">
              <div className="row g-4">
                <div className="col-md-4">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Select Team Leader *</label>
                    <select 
                      className="form-select"
                      value={selectedTL}
                      onChange={(e) => setSelectedTL(e.target.value)}
                    >
                      <option value="">Choose Team Leader</option>
                      {teamLeaders.map(tl => (
                        <option key={tl.id} value={tl.id}>
                          {tl.name} ({tl.email})
                        </option>
                      ))}
                    </select>
                    {teamLeaders.length === 0 && (
                      <small className="text-warning">
                        <i className="ri-alert-line me-1"></i>
                        No team leaders found. Please add team leaders first.
                      </small>
                    )}
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Select Executives *</label>
                    <div className="border rounded p-3 bg-light" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                      {getUnassignedExecutives().length > 0 ? (
                        getUnassignedExecutives().map(exec => (
                          <div key={exec.id} className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value={exec.id}
                              id={`exec-${exec.id}`}
                              checked={selectedExecutives.includes(exec.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedExecutives([...selectedExecutives, exec.id]);
                                } else {
                                  setSelectedExecutives(selectedExecutives.filter(id => id !== exec.id));
                                }
                              }}
                            />
                            <label className="form-check-label" htmlFor={`exec-${exec.id}`}>
                              <strong>{exec.name}</strong>
                              <br />
                              <small className="text-muted">{exec.email}</small>
                            </label>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-3">
                          <i className="ri-user-line fs-24 text-muted mb-2 d-block"></i>
                          <p className="text-muted mb-0">All executives are already assigned</p>
                        </div>
                      )}
                    </div>
                    <small className="text-muted mt-1">
                      Available: {getUnassignedExecutives().length} executives
                    </small>
                  </div>
                </div>
                <div className="col-md-2">
                  <div className="mb-3">
                    <label className="form-label">&nbsp;</label>
                    <button
                      className="btn btn-primary w-100"
                      onClick={handleAssignExecutives}
                      disabled={isLoading || !selectedTL || selectedExecutives.length === 0}
                    >
                      {isLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Assigning...
                        </>
                      ) : (
                        <>
                          <i className="ri-team-line me-2"></i>
                          Assign Team
                        </>
                      )}
                    </button>
                    {selectedExecutives.length > 0 && (
                      <small className="text-success mt-1 d-block">
                        {selectedExecutives.length} executive{selectedExecutives.length > 1 ? 's' : ''} selected
                      </small>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Current Teams */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <div>
                <h5 className="card-title mb-0">
                  <i className="ri-organization-chart me-2"></i>
                  Current Team Structure
                </h5>
                <p className="text-muted mb-0">Overview of all teams and their members</p>
              </div>
              <div className="text-end">
                <span className="badge bg-info fs-6">
                  {teamLeaders.length} Team{teamLeaders.length !== 1 ? 's' : ''}
                </span>
              </div>
            </div>
            <div className="card-body">
              {teamLeaders.length > 0 ? (
                teamLeaders.map(tl => {
                  const assignedExecs = getAssignedExecutives(tl.id);
                  return (
                    <div key={tl.id} className="border rounded p-4 mb-4 position-relative">
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="d-flex align-items-center">
                          <div className="avatar-sm bg-primary-subtle rounded-circle d-flex align-items-center justify-content-center me-3">
                            <i className="ri-user-star-line text-primary fs-16"></i>
                          </div>
                          <div>
                            <h6 className="mb-1 fw-semibold">{tl.name}</h6>
                            <p className="text-muted mb-0 small">{tl.email}</p>
                          </div>
                        </div>
                        <div className="text-end">
                          <span className={`badge ${assignedExecs.length > 0 ? 'bg-success' : 'bg-warning'} fs-6`}>
                            {assignedExecs.length} Executive{assignedExecs.length !== 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>
                      
                      {assignedExecs.length > 0 ? (
                        <div className="row g-3">
                          {assignedExecs.map(assignment => {
                            const executive = executives.find(exec => exec.id === assignment.executive_id);
                            return (
                              <div key={assignment.id} className="col-md-6 col-lg-4">
                                <div className="d-flex align-items-center justify-content-between p-3 bg-light rounded border">
                                  <div className="d-flex align-items-center">
                                    <div className="avatar-xs bg-success-subtle rounded-circle d-flex align-items-center justify-content-center me-2">
                                      <i className="ri-user-line text-success fs-12"></i>
                                    </div>
                                    <div>
                                      <h6 className="mb-0 small fw-medium">{executive?.name || 'Unknown Executive'}</h6>
                                      <small className="text-muted">{executive?.email || 'No email'}</small>
                                    </div>
                                  </div>
                                  <button
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={() => handleRemoveAssignment(assignment.id)}
                                    title="Remove from team"
                                  >
                                    <i className="ri-close-line"></i>
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="text-center py-4">
                          <i className="ri-team-line fs-24 text-muted mb-2 d-block"></i>
                          <p className="text-muted mb-0">No executives assigned to this team leader</p>
                          <small className="text-muted">Use the form above to assign executives</small>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-5">
                  <i className="ri-team-line fs-48 text-muted mb-3 d-block"></i>
                  <h5 className="text-muted mb-2">No Team Leaders Found</h5>
                  <p className="text-muted mb-0">
                    Please add team leaders first to start building teams.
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

export default TeamAssignment;