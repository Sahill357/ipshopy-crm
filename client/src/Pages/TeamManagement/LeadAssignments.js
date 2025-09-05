import React, { useState, useEffect, useContext } from 'react';
import { ConfigContext } from '../../Context/ConfigContext';
import { toast } from 'react-toastify';

const LeadAssignments = () => {
  const { leadCrmApiURL, leadCrmUser } = useContext(ConfigContext);
  const [importRecords, setImportRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [currentStage, setCurrentStage] = useState(1); // 1: Upload, 2: Split, 3: Assign
  const [uploadedFile, setUploadedFile] = useState(null);
  const [splitConfig, setSplitConfig] = useState({ chunks: 2 });
  const [splitParts, setSplitParts] = useState([]);
  const [executives, setExecutives] = useState([]);
  const [assignments, setAssignments] = useState({});
  const [batchData, setBatchData] = useState(null);

  useEffect(() => {
    if (leadCrmUser?.role === 'TL') {
      fetchImportRecords();
      fetchExecutives();
    }
  }, [leadCrmUser]);

  const fetchImportRecords = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${leadCrmApiURL}/leads/records?limit=20`, {
        credentials: 'include'
      });

      if (response.ok) {
        const data = await response.json();
        setImportRecords(data.data.records || []);
      } else {
        console.error('Failed to fetch import records');
      }
    } catch (error) {
      console.error('Error fetching import records:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchExecutives = async () => {
    try {
      // Use UUID for the API call, fallback to id if uuid is not available
      const teamLeaderId = leadCrmUser.uuid || leadCrmUser.id;
      
      console.log('🔍 Fetching executives for TL:', {
        teamLeaderId,
        leadCrmUser,
        apiURL: `${leadCrmApiURL}/teams/${teamLeaderId}/executives`
      });
      
      const response = await fetch(`${leadCrmApiURL}/teams/${teamLeaderId}/executives`, {
        credentials: 'include'
      });

      console.log('📡 API Response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('📊 API Response data:', data);
        
        // Ensure executives is always an array
        const executivesData = data.data || [];
        if (Array.isArray(executivesData)) {
          console.log('✅ Setting executives:', executivesData);
          console.log('✅ Number of executives found:', executivesData.length);
          if (executivesData.length > 0) {
            console.log('✅ First executive structure:', executivesData[0]);
          }
          setExecutives(executivesData);
        } else {
          console.warn('⚠️ Executives data is not an array:', executivesData);
          setExecutives([]);
        }
      } else {
        const errorText = await response.text();
        console.error('❌ Failed to fetch executives:', response.status, errorText);
        console.error('❌ Error response:', errorText);
        setExecutives([]); // Ensure it's always an array
      }
    } catch (error) {
      console.error('💥 Error fetching executives:', error);
      setExecutives([]); // Ensure it's always an array
    }
  };

  const handleFileUpload = async (file) => {
    if (!file) return;

    const formData = new FormData();
    formData.append('leadFile', file);

    try {
      const response = await fetch(`${leadCrmApiURL}/leads/import`, {
        method: 'POST',
        credentials: 'include',
        body: formData
      });

      if (response.ok) {
        const data = await response.json();
        setBatchData(data.data.batch);
        setUploadedFile(file);
        setCurrentStage(2);
        toast.success('File uploaded successfully!');
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to upload file');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      toast.error('Error uploading file');
    }
  };

  const handleSplitFile = async () => {
    if (!batchData || !splitConfig.chunks) return;

    try {
      const response = await fetch(`${leadCrmApiURL}/leads/split`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          batchId: batchData.id,
          parts: parseInt(splitConfig.chunks)
        })
      });

      if (response.ok) {
        const data = await response.json();
        setSplitParts(data.data.parts);
        setCurrentStage(3);
        // Fetch executives when moving to assignment stage
        await fetchExecutives();
        toast.success('File split successfully!');
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to split file');
      }
    } catch (error) {
      console.error('Error splitting file:', error);
      toast.error('Error splitting file');
    }
  };

  const handleAssignments = async () => {
    try {
      const assignmentPromises = splitParts.map((part, index) => {
        const executiveId = assignments[part.id];
        const note = `Part ${part.partIndex} - ${part.totalRows} leads to process`;
        
        if (!executiveId) return Promise.resolve();

        return fetch(`${leadCrmApiURL}/leads/assign`, {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            partId: part.id,
            executiveId: executiveId,
            note: note
          })
        });
      });

      const results = await Promise.all(assignmentPromises);
      const successCount = results.filter(r => r && r.ok).length;
      
      if (successCount > 0) {
        toast.success(`Successfully assigned ${successCount} parts to executives!`);
        setShowUploadModal(false);
        resetModal();
        fetchImportRecords();
      } else {
        toast.error('Failed to assign parts to executives');
      }
    } catch (error) {
      console.error('Error assigning parts:', error);
      toast.error('Error assigning parts');
    }
  };

  const resetModal = () => {
    setCurrentStage(1);
    setUploadedFile(null);
    setSplitConfig({ chunks: 2 });
    setSplitParts([]);
    setAssignments({});
    setBatchData(null);
  };

  if (leadCrmUser?.role !== 'TL') {
    return (
      <div className="alert alert-warning">
        <h4>Access Denied</h4>
        <p>This page is only accessible to Team Leaders.</p>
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
                <h4 className="mb-sm-0">Lead Assignments</h4>
                <div className="page-title-right">
                  <ol className="breadcrumb m-0">
                    <li className="breadcrumb-item">Dashboard</li>
                    <li className="breadcrumb-item active">Lead Assignments</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="card-title mb-0">Import & Assign Leads</h5>
                    <button 
                      className="btn btn-primary"
                      onClick={() => setShowUploadModal(true)}
                    >
                      <i className="ri-upload-cloud-line me-1"></i>
                      Import Leads
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Today's Import Records */}
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="card-title mb-0">Today's Import Records</h5>
                </div>
                <div className="card-body">
                  {isLoading ? (
                    <div className="text-center py-4">
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </div>
                  ) : importRecords.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th>File Name</th>
                            <th>Total Rows</th>
                            <th>Status</th>
                            <th>Parts</th>
                            <th>Assigned</th>
                            <th>Imported At</th>
                          </tr>
                        </thead>
                        <tbody>
                          {importRecords.map((record, index) => (
                            <tr key={index}>
                              <td>{record.filename}</td>
                              <td>
                                <span className="badge bg-info">{record.totalRows}</span>
                              </td>
                              <td>
                                <span className={`badge ${
                                  record.status === 'COMPLETED' ? 'bg-success' : 
                                  record.status === 'PROCESSING' ? 'bg-warning' : 'bg-danger'
                                }`}>
                                  {record.status}
                                </span>
                              </td>
                              <td>{record.partsCount}</td>
                              <td>{record.assignedTasks}</td>
                              <td>{new Date(record.importedAt).toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <div className="avatar-md mx-auto mb-4">
                        <div className="avatar-title bg-primary-subtle text-primary rounded-circle fs-36">
                          <i className="ri-file-list-3-line"></i>
                        </div>
                      </div>
                      <h5 className="mb-3">No Import Records</h5>
                      <p className="text-muted">
                        No lead files have been imported today. Click the "Import Leads" button to get started.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Upload Modal */}
          {showUploadModal && (
            <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
              <div className="modal-dialog modal-lg">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Import & Assign Leads</h5>
                    <button 
                      type="button" 
                      className="btn-close"
                      onClick={() => {
                        setShowUploadModal(false);
                        resetModal();
                      }}
                    ></button>
                  </div>
                  <div className="modal-body">
                    {/* Progress Steps */}
                    <div className="row mb-4">
                      <div className="col-12">
                        <div className="d-flex justify-content-between">
                          <div className={`text-center ${currentStage >= 1 ? 'text-primary' : 'text-muted'}`}>
                            <div className={`rounded-circle d-inline-flex align-items-center justify-content-center ${
                              currentStage >= 1 ? 'bg-primary text-white' : 'bg-light text-muted'
                            }`} style={{ width: '40px', height: '40px' }}>
                              <i className="ri-upload-line"></i>
                            </div>
                            <div className="mt-2">
                              <small>Upload File</small>
                            </div>
                          </div>
                          <div className={`text-center ${currentStage >= 2 ? 'text-primary' : 'text-muted'}`}>
                            <div className={`rounded-circle d-inline-flex align-items-center justify-content-center ${
                              currentStage >= 2 ? 'bg-primary text-white' : 'bg-light text-muted'
                            }`} style={{ width: '40px', height: '40px' }}>
                              <i className="ri-scissors-line"></i>
                            </div>
                            <div className="mt-2">
                              <small>Select Chunks</small>
                            </div>
                          </div>
                          <div className={`text-center ${currentStage >= 3 ? 'text-primary' : 'text-muted'}`}>
                            <div className={`rounded-circle d-inline-flex align-items-center justify-content-center ${
                              currentStage >= 3 ? 'bg-primary text-white' : 'bg-light text-muted'
                            }`} style={{ width: '40px', height: '40px' }}>
                              <i className="ri-user-add-line"></i>
                            </div>
                            <div className="mt-2">
                              <small>Assign Parts</small>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stage 1: Upload File */}
                    {currentStage === 1 && (
                      <div>
                        <h6 className="mb-3">Step 1: Upload Excel/CSV File</h6>
                        <div className="border-dashed border-2 border-primary rounded p-4 text-center">
                          <input
                            type="file"
                            accept=".csv,.xls,.xlsx,.xlsm,.xltx,.xltm"
                            onChange={(e) => {
                              const file = e.target.files[0];
                              if (file) {
                                // Validate file type
                                const allowedExtensions = ['.csv', '.xls', '.xlsx', '.xlsm', '.xltx', '.xltm'];
                                const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
                                
                                if (allowedExtensions.includes(fileExtension)) {
                                  handleFileUpload(file);
                                } else {
                                  toast.error('Please upload a valid file format (CSV, XLS, XLSX, XLSM, XLTX, XLTM)');
                                  e.target.value = '';
                                }
                              }
                            }}
                            className="d-none"
                            id="fileInput"
                          />
                          <label htmlFor="fileInput" className="cursor-pointer">
                            <i className="ri-upload-cloud-2-line fs-1 text-primary"></i>
                            <div className="mt-3">
                              <h6>Click to upload Excel/CSV file</h6>
                              <p className="text-muted mb-0">Supported: CSV, XLS, XLSX, XLSM, XLTX, XLTM (Max: 10MB)</p>
                            </div>
                          </label>
                        </div>
                      </div>
                    )}

                    {/* Stage 2: Select Chunks */}
                    {currentStage === 2 && (
                      <div>
                        <h6 className="mb-3">Step 2: Select Number of Chunks</h6>
                        {batchData && (
                          <div className="alert alert-info">
                            <strong>File:</strong> {batchData.filename}<br/>
                            <strong>Total Rows:</strong> {batchData.totalRows}
                          </div>
                        )}
                        <div className="mb-3">
                          <label className="form-label">Number of Chunks</label>
                          <input
                            type="number"
                            className="form-control"
                            min="2"
                            max={batchData?.totalRows || 10}
                            value={splitConfig.chunks}
                            onChange={(e) => setSplitConfig({ chunks: parseInt(e.target.value) })}
                          />
                          <div className="form-text">
                            Each chunk will have approximately {batchData ? Math.floor(batchData.totalRows / splitConfig.chunks) : 0} rows
                          </div>
                        </div>
                        <button 
                          className="btn btn-primary"
                          onClick={handleSplitFile}
                        >
                          Split File
                        </button>
                      </div>
                    )}

                    {/* Stage 3: Assign Parts */}
                    {currentStage === 3 && (
                      <div>
                        <h6 className="mb-3">Step 3: Assign Parts to Executives</h6>
                        
                        {/* Check if executives are available */}
                        {executives.length === 0 && (
                          <div className="alert alert-warning">
                            <i className="ri-alert-line me-2"></i>
                            <strong>No Executives Available</strong><br/>
                            You don't have any executives assigned to your team yet. <br/>
                            <span className="text-muted">Please contact your administrator to assign executives to your team, or if you have admin access, </span>
                            <a href="/team-assignment" className="alert-link">click here to assign executives to your team</a>.
                            <div className="mt-3">
                              <button 
                                className="btn btn-sm btn-outline-primary"
                                onClick={fetchExecutives}
                              >
                                <i className="ri-refresh-line me-1"></i>
                                Refresh Executive List
                              </button>
                            </div>
                          </div>
                        )}
                        
                        {executives.length > 0 && splitParts.map((part, index) => (
                          <div key={part.id} className="card mb-3">
                            <div className="card-body">
                              <div className="row align-items-center">
                                <div className="col-md-6">
                                  <h6 className="mb-1">Part {part.partIndex}</h6>
                                  <small className="text-muted">
                                    Rows {part.rowStart} - {part.rowEnd} ({part.totalRows} leads)
                                  </small>
                                </div>
                                <div className="col-md-6">
                                  <select
                                    className="form-select"
                                    value={assignments[part.id] || ''}
                                    onChange={(e) => setAssignments({
                                      ...assignments,
                                      [part.id]: e.target.value
                                    })}
                                  >
                                    <option value="">Select Executive</option>
                                    {Array.isArray(executives) && executives.map(exec => (
                                      <option key={exec.executiveId} value={exec.executiveId}>
                                        {exec.executiveName}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                        
                        {executives.length > 0 && (
                          <button 
                            className="btn btn-success"
                            onClick={handleAssignments}
                            disabled={splitParts.some(part => !assignments[part.id])}
                          >
                            Complete Assignment
                          </button>
                        )}
                        
                        {executives.length === 0 && (
                          <button 
                            className="btn btn-secondary"
                            disabled
                          >
                            Complete Assignment
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeadAssignments;