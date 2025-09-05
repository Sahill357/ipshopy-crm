import React, { useState, useEffect, useContext } from 'react';
import { ConfigContext } from '../../Context/ConfigContext';
import { toast } from 'react-toastify';

const MyTeam = () => {
  const { leadCrmApiURL, leadCrmUser } = useContext(ConfigContext);
  const [teamMembers, setTeamMembers] = useState([]);
  const [teamStats, setTeamStats] = useState({
    totalMembers: 0,
    activeMembers: 0,
    totalLeads: 0,
    conversionRate: 0,
    monthlyTarget: 0
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (leadCrmUser?.role === 'TL') {
      fetchMyTeam();
    }
  }, [leadCrmUser]);

  const fetchMyTeam = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${leadCrmApiURL}/team-assignments/my-team/${leadCrmUser.id}`, {
        credentials: 'include'
      });

      if (response.ok) {
        const data = await response.json();
        setTeamMembers(data.data.members || []);
        setTeamStats(data.data.stats || teamStats);
      } else {
        console.error('Failed to fetch team data');
      }
    } catch (error) {
      console.error('Error fetching team data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getExecutivePerformance = (member) => {
    // Return the actual performance data from the API response
    return member.performance || {
      leadsAssigned: 0,
      leadsConverted: 0,
      conversionRate: 0
    };
  };

  if (leadCrmUser?.role !== 'TL') {
    return (
      <div className="alert alert-warning">
        <h4>Access Denied</h4>
        <p>This page is only accessible to Team Leaders.</p>
      </div>
    );
  }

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
            <h4 className="mb-sm-0">My Team</h4>
            <div className="page-title-right">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item">Dashboard</li>
                <li className="breadcrumb-item active">My Team</li>
              </ol>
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
                  <p className="text-uppercase fw-medium text-muted text-truncate mb-0">
                    Team Members
                  </p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                    <span className="counter-value">{teamMembers.length}</span>
                  </h4>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-success-subtle rounded fs-3">
                    <i className="bx bx-group text-success"></i>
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
                    Active Members
                  </p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                    <span className="counter-value">{teamStats.activeMembers}</span>
                  </h4>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-info-subtle rounded fs-3">
                    <i className="bx bx-user-check text-info"></i>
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
                    Total Leads
                  </p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                    <span className="counter-value">{teamStats.totalLeads}</span>
                  </h4>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-warning-subtle rounded fs-3">
                    <i className="bx bx-clipboard text-warning"></i>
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
                    Conversion Rate
                  </p>
                </div>
              </div>
              <div className="d-flex align-items-end justify-content-between mt-4">
                <div>
                  <h4 className="fs-22 fw-semibold ff-secondary mb-4">
                    <span className="counter-value">{teamStats.conversionRate}</span>%
                  </h4>
                </div>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-primary-subtle rounded fs-3">
                    <i className="bx bx-trending-up text-primary"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Members */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Team Members</h5>
            </div>
            <div className="card-body">
              {teamMembers.length > 0 ? (
                <div className="row">
                  {teamMembers.map(member => {
                    const performance = getExecutivePerformance(member);
                    return (
                      <div key={member.id} className="col-lg-6 col-xl-4 mb-4">
                        <div className="card member-card h-100">
                          <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                              <div className="avatar-sm flex-shrink-0 me-3">
                                <div className="avatar-title bg-soft-primary text-primary rounded-circle fs-16">
                                  {member.name?.charAt(0)?.toUpperCase() || 'E'}
                                </div>
                              </div>
                              <div className="flex-grow-1">
                                <h6 className="mb-1">{member.name}</h6>
                                <p className="text-muted mb-0">{member.email}</p>
                              </div>
                            </div>
                            
                            <div className="row text-center">
                              <div className="col-4">
                                <div className="border-end">
                                  <h5 className="mb-1">{performance.leadsAssigned}</h5>
                                  <p className="text-muted mb-0 fs-12">Assigned</p>
                                </div>
                              </div>
                              <div className="col-4">
                                <div className="border-end">
                                  <h5 className="mb-1">{performance.leadsConverted}</h5>
                                  <p className="text-muted mb-0 fs-12">Converted</p>
                                </div>
                              </div>
                              <div className="col-4">
                                <h5 className="mb-1">{performance.conversionRate}%</h5>
                                <p className="text-muted mb-0 fs-12">Rate</p>
                              </div>
                            </div>
                            
                            <div className="mt-3">
                              <div className="progress progress-sm">
                                <div 
                                  className="progress-bar bg-success" 
                                  role="progressbar" 
                                  style={{ width: `${performance.conversionRate}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-4">
                  <div className="avatar-md mx-auto mb-4">
                    <div className="avatar-title bg-primary-subtle text-primary rounded-circle fs-36">
                      <i className="bx bx-group"></i>
                    </div>
                  </div>
                  <h5 className="mb-3">No Team Members Assigned</h5>
                  <p className="text-muted">
                    You don't have any executives assigned to your team yet. 
                    Contact your administrator to assign team members.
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

export default MyTeam;