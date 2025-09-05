import React, { useState, useEffect, useContext } from "react";
import PageTitle from "../../Components/PageTitle";
import axios from "axios";
import Select from 'react-select';
import { NavLink, useNavigate } from "react-router-dom";
import { ConfigContext } from "../../Context/ConfigContext";
import Swal from 'sweetalert2';
import { TextBox } from "../../Components/InputElements";

function LeadManagement() {
  const { apiURL, apiHeaderJSON } = useContext(ConfigContext);
  const navigate = useNavigate();
  
  const [state, setState] = useState({
    employee_id: 0,
    rows: [],
    next: false,
    prev: false,
    page: 1,
    limit: 10,
    total_records: 0,
    total_pages: 0,
    loadingList: false,
    postLoading: false,
    Agency_rows: [],
    verification_agency_id: '',
    selectedEmployeeId: null,
    selectedRows: [],
    employee_verification_status: '',
    keyword: '',
    from_date: '',
    to_date: '',
    selectOption: '',
  });

  useEffect(() => {
    setState(prevState => ({ ...prevState, loadingList: true }));
    GetList();
    GetVerificationAgencyList();
  }, []);
  const GetList = () => {
    const headers = apiHeaderJSON;
    const employee_verification_status = state.employee_verification_status;
    console.log("Employee Verification Status:", employee_verification_status);
    
    axios
      .get(`${apiURL}Employees/GetEmployeesByBackgroundVerification`, {
        params: {
          limit: state.limit,
          page: state.page,
          keyword: state.keyword,
          from_date: state.from_date,
          to_date: state.to_date,
          employee_verification_status: state.employee_verification_status,
        },
        headers,
      })
      .then((response) => {
        const data = response.data;
        console.log("DATA", data);
        if (response.data.success === true) {
          setState(prevState => ({
            ...prevState,
            rows: data.data,
            next: data.next,
            prev: data.prev,
            page: data.page,
            total_records: data.total_records,
            total_pages: data.total_pages,
            loadingList: false,
          }));
        } else {
          setState(prevState => ({ ...prevState, loadingList: false }));
        }
      });
  };

  const handleSubmit = () => {
    const headers = apiHeaderJSON;
    if (!state.verification_agency_id) {
      Swal.fire({
        icon: "warning",
        title: "<strong>Oops..</strong>",
        text: "Please select Agency !!",
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
      });
      return;
    }
    
    const formData = {
      verification_agency_id: state.verification_agency_id,
      employee_id: state.selectedRows,
    };

    axios.post(`${apiURL}Masters/AssignAgency`, formData, { headers }).then((response) => {
      const { success } = response.data;
      Swal.fire({
        title: `<strong>${response.data.success === true ? 'Success' : 'Failed'}</strong>`,
        text: response.data.message,
        icon: response.data.success === true ? 'success' : 'error',
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
      });
      setState(prevState => ({ ...prevState, loadingList: true }));
      GetList();
    });
  };
  const handleSelectAgency = (selectedOption) => {
    setState(prevState => ({
      ...prevState,
      verification_agency_id: selectedOption.value,
    }));
  };

  const handleSelectStatus = (selectedOption) => {
    setState(prevState => ({
      ...prevState,
      selectOption: selectedOption,
      employee_verification_status: selectedOption.value,
    }));
    GetList();
  };

  const handleInputSearch = () => {
    GetList();
  };

  const handleInputChange = (e) => {
    setState(prevState => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
    
    if (e.target.value === "") {
      GetList();
    }
  };
  
  const handleClearAll = () => {
    setState({
      employee_id: 0,
      rows: [],
      next: false,
      prev: false,
      page: 1,
      limit: 10,
      total_records: 0,
      total_pages: 0,
      loadingList: false,
      postLoading: false,
      keyword: "",
      from_date: "",
      to_date: "",
      selectOption: "",
      Agency_rows: [],
      verification_agency_id: '',
      selectedEmployeeId: null,
      selectedRows: [],
      employee_verification_status: '',
    });
    GetList();
  };

  const handleCheckboxChange = (employeeId) => {
    setState((prevState) => {
      const selectedRows = [...prevState.selectedRows];

      if (selectedRows.includes(employeeId)) {
        selectedRows.splice(selectedRows.indexOf(employeeId), 1);
      } else {
        selectedRows.push(employeeId);
      }

      return { ...prevState, selectedRows };
    });
  };

  const handleSelectAll = () => {
    setState((prevState) => {
      const selectedRows = prevState.selectedRows.length === prevState.rows.length
        ? []
        : prevState.rows.map((row) => row.employee_id);

      return { ...prevState, selectedRows };
    });
  };

  const handleSelectAllDropdown = (action) => {
    if (action === 'select-all') {
      setState(prevState => ({ 
        ...prevState, 
        selectedRows: prevState.rows.map((row) => row.employee_id) 
      }));
    } else if (action === 'deselect-all') {
      setState(prevState => ({ ...prevState, selectedRows: [] }));
    }
  };

  const GetVerificationAgencyList = () => {
    const headers = apiHeaderJSON;
    axios.get(`${apiURL}Masters/GetVerificationAgencyList`, { headers })
      .then((response) => {
        const data = response.data;
        if (response.data.success === true) {
          setState(prevState => ({
            ...prevState,
            Agency_rows: data.data.map((row) => ({
              value: row.verification_agency_id,
              label: row.verification_agency_name
            }))
          }));
        }
      });
  };

  const handlePrev = () => {
    if (state.prev === true) {
      setState(prevState => ({ ...prevState, page: prevState.page - 1 }));
      GetList();
      GetVerificationAgencyList();
    }
  };
  
  const handleNext = () => {
    if (state.next === true) {
      setState(prevState => ({ ...prevState, page: prevState.page + 1 }));
      GetList();
      GetVerificationAgencyList();
    }
  };
  
  const handleChange = (e) => {
    setState(prevState => ({ ...prevState, page: parseInt(e.target.value, 10) }));
    GetList();
    GetVerificationAgencyList();
  };

  const handleDropdownItemClick = (value) => {
    console.log('Selected Value:', value);
  };

  const options = [
    { value: '0', label: 'UnAssign' },
    { value: '1', label: 'Pending' },
    { value: '2', label: 'Verified' },
    { value: '3', label: 'Issue' },
  ];
  
  const customStyles = {
    option: (provided, selectState) => ({
      ...provided,
      backgroundColor: selectState.isSelected ? '#007bff' : '#fff',
      color: selectState.isSelected ? '#fff' : '#333',
      ':hover': {
        backgroundColor: '#007bff',
        color: '#FFF',
      },
    }),
  };

  return (
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <br />
            <PageTitle title={`Lead Management`} primary={`Home`} />
            <div className="row">
              <div className="col-md-12">
                <div className="card">
                  <div className="card-header align-items-center d-flex">
                    <div className='col-md-3'>
                      <label htmlFor="keyword">Employee Name</label>
                      <div className="input-group">
                        <input type="search" className="form-control" onChange={handleInputChange} name="keyword" value={state.keyword} aria-label="Recipient's username" aria-describedby="button-addon2" placeholder="Enter Employee Name" />
                        <button className="btn btn-success" onClick={handleInputSearch} type="button" id="button-addon2"><i className="ri-search-line"></i></button>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="row" style={{ marginLeft: "20px" }}>
                        <div className='col-md-4'>
                          <TextBox type="Date" id="from_date" name="from_date" label="From date" value={state.from_date} change={handleInputChange} />
                        </div>
                        <div className='col-md-4'>
                          <TextBox type="Date" id="to_date" name="to_date" label="To date" value={state.to_date} change={handleInputChange} />
                        </div>
                        <div className='col-md-4'>
                          <div>
                            <label>Check Status</label>
                          </div>
                          <Select options={options} value={state.selectOption} onChange={handleSelectStatus} styles={customStyles} placeholder="Select Status" />
                        </div>
                      </div>
                    </div>
                    <div className='col-md-3'>
                      <div style={{ float: "right" }}>
                        <label>Assign Agency's</label>
                        <div></div>
                        <button
                          data-bs-toggle="modal"
                          data-bs-target={`#varyingcontentModal`}
                          type="button"
                          className={`btn btn-info btn-label waves-effect right waves-light ${(state.selectedRows.length === 0) ? ' enable' : ''}`}>
                          <i className="ri-user-settings-line label-icon align-middle fs-16 ms-2" />
                          Assign Agency
                        </button>
                      </div>

                    </div>
                    <div className="modal fade" id={`varyingcontentModal`} tabIndex={-1} aria-labelledby="varyingcontentModalLabel" aria-hidden="true">
                      <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                          <div className="modal-header">
                            <h5 className="modal-title" id="varyingcontentModalLabel">Select Agency</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                          </div>
                          <div className="modal-body">
                            <form>
                              <div className="mb-3">
                                <Select onChange={handleSelectAgency} hint={`Select Agency`} options={state.Agency_rows} />
                              </div>
                            </form>
                          </div>
                          <div className="modal-footer">
                            <button type="button" className="btn btn-light" data-bs-dismiss="modal">Close</button>
                            <button
                              type="button"
                              onClick={() => handleSubmit(state.selectedEmployeeId)}
                              className="btn btn-success"
                              data-bs-dismiss="modal"
                            >
                              Assign
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card-body">
                    <table className={`table table-bordered table-hover`}>
                      <thead className="table-light">
                        <tr>
                          <th>
                            <div className="btn-group" style={{ background: "rgb(221 224 227)" }}>
                              <button type="button" className="btn">
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  checked={state.selectedRows.length === state.rows.length}
                                  onChange={handleSelectAll}
                                />
                              </button>
                              <button
                                type="button"
                                className="btn dropdown-toggle dropdown-toggle-split"
                                id="dropdownMenuReference"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                                data-bs-reference="parent"
                                style={{ background: "#c7c7c7" }}
                              >
                                <span className="visually-hidden">Toggle Dropdown</span>
                              </button>
                              <ul className="dropdown-menu" aria-labelledby="dropdownMenuReference">
                                <li>
                                  <button className="dropdown-item" onClick={() => handleSelectAllDropdown('select-all')}>
                                    Select All
                                  </button>
                                </li>
                                <li>
                                  <button className="dropdown-item" onClick={() => handleSelectAllDropdown('deselect-all')}>
                                    Deselect All
                                  </button>
                                </li>
                              </ul>
                            </div>
                          </th>
                          <th>Employee Code</th>
                          <th>Employee Name</th>
                          <th>Employee Mobile Number</th>
                          <th>Employee Email Address</th>
                          <th>Assigned Agency's</th>
                          <th>Employee Status</th>

                          <th className="text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {state.rows.map((row) => {
                          return (
                            <tr key={row.employee_id}>
                              <td >
                                <div className="d-flex justify-content-center align-items-center">
                                  <input type="checkbox" className="form-check-input" checked={state.selectedRows.includes(row.employee_id)} onChange={() => handleCheckboxChange(row.employee_id)} />
                                </div>
                              </td>
                              <td>{row.employee_code}</td>
                              <td>
                                <NavLink to={`/Profile/${row.employee_id}`}>
                                  {row.employee_name}
                                </NavLink>
                              </td>
                              <td>{row.employee_mobile_number}</td>
                              <td>{row.employee_email_address}</td>
                              <td>{row.employee_email_address}</td>
                              <td><span className="badge bg-info">{row.employee_email_address}</span></td>
                              <td className="d-flex justify-content-around">

                                <div className="btn-group">
                                  <button type="button" className="btn btn-success">Action's</button>
                                  <button type="button" className="btn btn-success dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false" />
                                  <div className="dropdown-menu">
                                    <a className="dropdown-item" href="#" onClick={() => handleDropdownItemClick(0)}>UnAssign</a>
                                    <a className="dropdown-item" href="#" onClick={() => handleDropdownItemClick(1)}>Pending</a>
                                    <a className="dropdown-item" href="#" onClick={() => handleDropdownItemClick(2)}>Verified</a>
                                    <a className="dropdown-item" href="#" onClick={() => handleDropdownItemClick(3)}>Issue</a>
                                    
                                    
                                  </div>
                                </div>

                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot className="table-light">
                        <tr>
                          <th colSpan={8}>
                            <div className="d-flex justify-content-between">
                              <button
                                 enable={
                                  state.prev === false &&
                                    state.loadingList === false
                                    ? true
                                    : false
                                }
                                type="button"
                                onClick={() => handlePrev()}
                                className={`btn btn-warning btn-label waves-effect waves-light`}
                              >
                                <i className="ri-arrow-left-line label-icon align-middle fs-16 me-2" />
                                Previous
                              </button>
                              <div
                                className="col-md-4"
                                style={{ display: "flex", alignItems: "center" }}
                              >
                                {
                                  <small>
                                    Total Records: {state.total_records} |
                                    Total Pages: {state.total_pages} |
                                    Current Page: {state.page}
                                  </small>
                                }
                              </div>
                              <div className="col-md-2">
                                <select
                                  className="form-select"
                                  onChange={(e) => handleChange(e)}
                                >
                                  {Array.from(
                                    { length: state.total_pages },
                                    (_, i) => (
                                      <option
                                        selected={state.page === i + 1}
                                        key={i}
                                        value={i + 1}
                                      >
                                        Page {i + 1}
                                      </option>
                                    )
                                  )}
                                </select>
                              </div>
                              <button
                                 enable={
                                  state.next === false &&
                                    state.loadingList === false
                                    ? true
                                    : false
                                }
                                type="button"
                                onClick={() => handleNext()}
                                className={`btn btn-primary btn-label waves-effect right waves-light`}
                              >
                                <i className="ri-arrow-right-line label-icon align-middle fs-16 ms-2" />
                                Next
                              </button>
                            </div>
                          </th>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}

export default LeadManagement;
