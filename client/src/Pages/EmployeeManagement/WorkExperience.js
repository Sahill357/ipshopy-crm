import React, { Component } from 'react';
import Select from 'react-select';
import withRouter from "../../Utils/withRouter";
import Swal from "sweetalert2";
import axios from "axios";
import { ConfigContext } from "../../Context/ConfigContext";
import { NavLink } from "react-router-dom";


// Sample blood group options
const bloodGroupOptions = [
  { value: 'A+', label: 'A+' },
  { value: 'B+', label: 'B+' },
  // Add more options as needed
];
 
class WorkExperience extends Component {
  static contextType = ConfigContext;
  constructor(props) {
    super(props);

    // Initial state to store form data and validation errors
    this.state = {
      company_name: '',
      experience_period: '',
      last_CTC: '',
      designation: '',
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
      errors: {} // Store validation errors
    };
  }
  componentDidMount() {
    this.setState({ loadingList: true }, (prevState) => {
      this.GetList();
    });
  }

  // Handler function to update state on input change
  handleInputChange = (e) => {
    const { name, value } = e.target;

    // Clear the specific error related to the changed input
    this.setState((prevState) => ({
      [name]: value,
      errors: {
        ...prevState.errors,
        [name]: '',
      },
    }));
  };

  // Handler function for Select component change
  handleSelectChange = (name, selectedOption) => {
    // Clear the specific error related to the changed input
    this.setState((prevState) => ({
      [name]: selectedOption.value,
      errors: {
        ...prevState.errors,
        [name]: '',
      },
    }));
  };

 
// Handler function for form submission
handleSubmit = (e) => {
  e.preventDefault();
  const { apiURL, apiHeaderJSON } = this.context;
  const headers = apiHeaderJSON;
  const employee_id = this.props.params.employee_id;
  var formData = {
    employee_id: employee_id,
    company_name: this.state.company_name,
    designation: this.state.designation,
    experience_period: this.state.experience_period,
    last_CTC: this.state.last_CTC,
    employee_work_experience_document_references: this.state.employee_work_experience_document_references,
  }

  console.log("submit===>",formData);

  axios.post(`${apiURL}Employees/CreateEmployeeWorkExperience`, formData, { headers }).then((response) => {
    console.log(response, "response");
    const { success } = response.data;
    if (success === true) {
      this.setState({
        company_name: '',
        designation: '',
        experience_period: '',
        last_CTC: '',
        employee_work_experience_document_references: '',
      })

      this.setState({ loadingList: true }, (prevState) => {
        this.GetList();
      })
      Swal.fire({
        title: `<strong>${response.data.success === true ? 'Success' : 'Failed'}</strong>`,
        text: response.data.message,
        icon: response.data.success === true ? 'success' : 'error',
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
      })
    } else {
      Swal.fire({
        title: `<strong>${response.data.success === true ? 'Success' : 'Failed'}</strong>`,
        text: response.data.message,
        icon: response.data.success === true ? 'success' : 'error',
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
      })
      this.setState({ loadingList: true }, (prevState) => {
        this.GetList();
      })
    }

  })
};
GetList = () => {
  const { apiURL, apiHeaderJSON } = this.context;
  const headers = apiHeaderJSON;

  axios
    .get(`${apiURL}Employees/GetEmployeeWorkExperiences`, {
      params: {
        limit: this.state.limit,
        page: this.state.page,
        keyword: this.state.keyword,
        from_date: this.state.from_date,
        to_date: this.state.to_date,
      },
      headers,
    })
    .then((response) => {
      var data = response.data;
      console.log("DATADOC  ", data);
      if (response.data.success === true) {
        this.setState({
          rows: data.data,
          next: data.next,
          prev: data.prev,
          page: data.page,
          total_records: data.total_records,
          total_pages: data.total_pages,
          loadingList: false,
        });
      } else {
        this.setState({ loadingList: false });
      }
    });
};
handleDelete = (id) => {
  const { apiURL, apiHeaderJSON } = this.context;
  const headers = apiHeaderJSON;
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      this.setState({ status: true });
      const formData = {
        employee_work_experience_id: id,
      };
      axios
        .post(`${apiURL}Employees/DeleteEmployeeWorkExperience`, formData, { headers })
        .then((response) => {
          Swal.fire({
            title: `<strong>${response.data.success === true ? "Success" : "Failed"
              }</strong>`,
            text: response.data.message,
            icon: response.data.success === true ? "success" : "error",
          });
          this.setState({ status: false });
          if (response.data.success === true) {
            this.setState({ loadingList: true }, (prevState) => {
              this.GetList();
            });
          }
        })
        .catch((error) => {
          // Handle any errors that occur during the request
          Swal.fire({
            title: <strong>Error</strong>,
            html: error,
            icon: "error",
          });
        });
    }
  });
};

  // Custom validation function with regex
  validateForm = () => {
    const errors = {};

    // Validate individual fields
    if (!this.state.bloodGroup) {
      errors.bloodGroup = 'Blood Group is required';
    }

    if (!this.state.employeeCategory) {
      errors.employeeCategory = 'Employee Category is required';
    }

    if (!this.state.employeeType) {
      errors.employeeType = 'Employee Type is required';
    }

    if (!this.state.permanentAddress) {
      errors.permanentAddress = 'Permanent Address is required';
    }

    // Regex for valid 6-digit pin code
    const pinCodeRegex = /^[0-9]{6}$/;

    if (!this.state.pinCode) {
      errors.pinCode = 'Pin Code is required';
    } else if (!pinCodeRegex.test(this.state.pinCode)) {
      errors.pinCode = 'Invalid Pin Code. Must be a 6-digit number.';
    }

    // Add more validation rules as needed



    return errors;
  };

  render() {
    const { errors } = this.state;

    return (
      <>
        <div className='d-flex justify-content-between align-items-center'>
          <div>
            <h5>Work Experience</h5>
            <p className="text-muted">
              Fill all information below
            </p>
          </div>

          <div>
            {/* Grids in modals */}
            <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModalgrid">
            <i className="ri-menu-add-fill" style={{ fontSize: "16px" }} />
            </button>
            <div className="modal fade" id="exampleModalgrid" tabIndex={-1} aria-labelledby="exampleModalgridLabel" aria-modal="true">
              <div className="modal-dialog modal-xl">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title" id="exampleModalgridLabel">Work Experience</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                  </div>
                  <div className="modal-body">
                    <div className="container mt-2">
                      <form onSubmit={this.handleSubmit}>
                        {/* First Column */}
                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <label htmlFor="company_name" className="form-label">Previous Company Name:</label>
                            <input
                              type="text"
                              id="company_name"
                              name="company_name"
                              value={this.state.company_name}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.company_name ? 'is-invalid' : ''}`}
                              placeholder="Enter Previous Company Name"
                              required
                            />
                            {errors.company_name && <div className="invalid-feedback">{errors.company_name}</div>}
                          </div>


                          
                          <div className="col-md-6 mb-3">
                            <label htmlFor="designation" className="form-label">  Designation:</label>
                            <input
                              type="text"
                              id="designation"
                              name="designation"
                              value={this.state.designation}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.designation ? 'is-invalid' : ''}`}
                              placeholder="Enter Experience In Years"
                              required
                            />
                            {errors.designation && <div className="invalid-feedback">{errors.designation}</div>}
                          </div>
                        </div>

                        {/* Second Column */}
                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <label htmlFor="experience_period" className="form-label">Experience Period:</label>
                            <input
                              type="number"
                              id="experience_period"
                              name="experience_period"
                              value={this.state.experience_period}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.experience_period ? 'is-invalid' : ''}`}
                              placeholder="Enter Experience In Years"
                              required
                            />
                            {errors.experience_period && <div className="invalid-feedback">{errors.experience_period}</div>}
                          </div>

                          <div className="col-md-6 mb-3">
                            <label htmlFor="last_CTC" className="form-label">Last CTC:</label>
                            <input
                              type="number"
                              id="last_CTC"
                              name="last_CTC"
                              value={this.state.last_CTC}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.last_CTC ? 'is-invalid' : ''}`}
                              placeholder="Enter Your Last CTC"
                              required
                            />
                            {errors.last_CTC && <div className="invalid-feedback">{errors.last_CTC}</div>}
                          </div>

                        </div>


                        {/* Third Column */}
                        <div className="row">
                          <div className="col-md-4 mb-3">
                            <label htmlFor="employee_work_experience_document_references" className="form-label">Refrence Name 1:</label>
                            <input
                              type="text"
                              id="employee_work_experience_document_references"
                              name="employee_work_experience_document_references"
                              value={this.state.employee_work_experience_document_references}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.employee_work_experience_document_references ? 'is-invalid' : ''}`}
                              placeholder="Enter Refrence Name 1"
                              required
                            />
                            {errors.employee_work_experience_document_references && <div className="invalid-feedback">{errors.employee_work_experience_document_references}</div>}
                          </div>


                          <div className="col-md-4 mb-3">
                            <label htmlFor="employee_work_experience_document_references" className="form-label">Refrence Contact 1:</label>
                            <input
                              type="number"
                              id="employee_work_experience_document_references"
                              name="employee_work_experience_document_references"
                              value={this.state.employee_work_experience_document_references}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.employee_work_experience_document_references ? 'is-invalid' : ''}`}
                              placeholder="Enter Refrence Contact 2"
                              required
                            />
                            {errors.employee_work_experience_document_references && <div className="invalid-feedback">{errors.employee_work_experience_document_references}</div>}
                          </div>

                          <div className="col-md-4 mb-3">
                            <label htmlFor="employee_work_experience_document_references" className="form-label">Refrence Email 1:</label>
                            <input
                              type="text"
                              id="employee_work_experience_document_references"
                              name="employee_work_experience_document_references"
                              value={this.state.employee_work_experience_document_references}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.employee_work_experience_document_references ? 'is-invalid' : ''}`}
                              placeholder="Enter Refrence Email 1"
                              required
                            />
                            {errors.employee_work_experience_document_references && <div className="invalid-feedback">{errors.employee_work_experience_document_references}</div>}
                          </div>
                        </div>

                        {/* Fourth Column */}
                        <div className="row">
                          <div className="col-md-4 mb-3">
                            <label htmlFor="employee_work_experience_document_references" className="form-label">Refrence Name 2:</label>
                            <input
                              type="text"
                              id="employee_work_experience_document_references"
                              name="employee_work_experience_document_references"
                              value={this.state.employee_work_experience_document_references}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.employee_work_experience_document_references ? 'is-invalid' : ''}`}
                              placeholder="Enter Refrence Name 2"
                              required
                            />
                            {errors.employee_work_experience_document_references && <div className="invalid-feedback">{errors.employee_work_experience_document_references}</div>}
                          </div>


                          <div className="col-md-4 mb-3">
                            <label htmlFor="employee_work_experience_document_references" className="form-label">Refrence Contact 2:</label>
                            <input
                              type="number"
                              id="employee_work_experience_document_references"
                              name="employee_work_experience_document_references"
                              value={this.state.employee_work_experience_document_references}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.employee_work_experience_document_references ? 'is-invalid' : ''}`}
                              placeholder="Enter Refrence Contact 2"
                              required
                            />
                            {errors.employee_work_experience_document_references && <div className="invalid-feedback">{errors.employee_work_experience_document_references}</div>}
                          </div>

                          <div className="col-md-4 mb-3">
                            <label htmlFor="employee_work_experience_document_references" className="form-label">Refrence Email 2:</label>
                            <input
                              type="text"
                              id="employee_work_experience_document_references"
                              name="employee_work_experience_document_references"
                              value={this.state.employee_work_experience_document_references}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.employee_work_experience_document_references ? 'is-invalid' : ''}`}
                              placeholder="Enter Refrence Email 3"
                              required
                            />
                            {errors.employee_work_experience_document_references && <div className="invalid-feedback">{errors.employee_work_experience_document_references}</div>}
                          </div>
                        </div>

                        {/* Fifth Column */}
                        <div className="row">
                          <div className="col-md-4 mb-3">
                            <label htmlFor="employee_work_experience_document_references" className="form-label">Refrence Name 3:</label>
                            <input
                              type="text"
                              id="employee_work_experience_document_references"
                              name="employee_work_experience_document_references"
                              value={this.state.employee_work_experience_document_references}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.employee_work_experience_document_references ? 'is-invalid' : ''}`}
                              placeholder="Enter Refrence Name 3"
                              required
                            />
                            {errors.employee_work_experience_document_references && <div className="invalid-feedback">{errors.employee_work_experience_document_references}</div>}
                          </div>


                          <div className="col-md-4 mb-3">
                            <label htmlFor="employee_work_experience_document_references" className="form-label">Refrence Contact 3:</label>
                            <input
                              type="number"
                              id="employee_work_experience_document_references"
                              name="employee_work_experience_document_references"
                              value={this.state.employee_work_experience_document_references}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.employee_work_experience_document_references ? 'is-invalid' : ''}`}
                              placeholder="Enter Refrence Contact "
                              required
                            />
                            {errors.employee_work_experience_document_references && <div className="invalid-feedback">{errors.employee_work_experience_document_references}</div>}
                          </div>

                          <div className="col-md-4 mb-3">
                            <label htmlFor="employee_work_experience_document_references" className="form-label">Refrence Email 3:</label>
                            <input
                              type="text"
                              id="employee_work_experience_document_references"
                              name="employee_work_experience_document_references"
                              value={this.state.employee_work_experience_document_references}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.employee_work_experience_document_references ? 'is-invalid' : ''}`}
                              placeholder="Enter Refrence Email 3"
                              required
                            />
                            {errors.employee_work_experience_document_references && <div className="invalid-feedback">{errors.employee_work_experience_document_references}</div>}
                          </div>
                        </div>

                      </form>
                      <div className="d-flex justify-content-end">
                        <button type="button" onClick={this.handleSubmit} className="btn btn-success btn-label waves-effect right waves-light">
                          <i className="bx bx-save label-icon align-middle fs-16 ms-2" /> Save </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>



        </div>
        <div className="card-body">
          <table className={`table table-bordered table-stripped`}>
            <thead className="table-light">
              <tr>
                <th>Previous Company Name</th>
                <th>Designation</th>
                <th>Experience Period</th>
                <th>Last CTC</th>
                <th>Refrences</th>
                <th className="text-center">Action</th>
                {/* <th>Refrence Name 1</th>
                <th>Refrence Contact 1</th>
                <th>Refrence Email 1</th>
                <th>Refrence Name 2</th>
                <th>Refrence Contact 2</th>
                <th>Refrence Email 2</th>
                <th>Refrence Name 3</th>
                <th>Refrence Contact 3</th>
                <th>Refrence Email 3</th> */}

              </tr>
            </thead>
            <tbody>
              {this.state.rows.map((row) => {
                return (
                  <tr key={row.employee_work_experience_id}>
                    <td>{row.company_name}</td>
                    <td>{row.designation}</td>
                    <td>{row.experience_period}</td>
                    <td>{row.last_CTC}</td>
                    <td>{row.employee_work_experience_document_references}</td>
                    <td className="d-flex justify-content-around">
                      {/* <NavLink to={`/Employee/UpdateCandidate/employee_id=${row.employee_id}`}>
                        <button
                          type="button"
                          className="btn-icon btn btn-sm btn-outline-primary"
                        >
                          {" "}
                          <i className="ri-edit-box-line"></i>{" "}
                        </button>{" "}
                      </NavLink> */}
                      <button
                        onClick={() =>
                          this.handleDelete(row.employee_work_experience_id)
                        }
                        className="btn-icon btn btn-sm btn-outline-danger"
                      >
                        {" "}
                        <i className="ri-delete-bin-line"></i>{" "}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="table-light">
              <tr>
                <th colSpan={6}>
                  <div className="d-flex justify-content-between">
                    <button
                      disabled={
                        this.state.prev === false &&
                          this.state.loadingList === false
                          ? true
                          : false
                      }
                      type="button"
                      onClick={() => this.handlePrev()}
                      className={`btn btn-warning btn-label waves-effect waves-light`}
                    >
                      <i className="ri-arrow-left-line label-icon align-middle fs-16 me-2" />{" "}
                      Previous
                    </button>
                    <div
                      className="col-md-4"
                      style={{ display: "flex", alignItems: "center" }}
                    >
                      {
                        <small>
                          Total Records: {this.state.total_records} |
                          Total Pages: {this.state.total_pages} |
                          Current Page: {this.state.page}
                        </small>
                      }
                    </div>
                    <div className="col-md-2">
                      <select
                        className="form-select"
                        onChange={(e) => this.handleChange(e)}
                      >
                        {Array.from(
                          { length: this.state.total_pages },
                          (_, i) => (
                            <option
                              selected={this.state.page === i + 1}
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
                      disabled={
                        this.state.next === false &&
                          this.state.loadingList === false
                          ? true
                          : false
                      }
                      type="button"
                      onClick={() => this.handleNext()}
                      className={`btn btn-primary btn-label waves-effect right waves-light`}
                    >
                      <i className="ri-arrow-right-line label-icon align-middle fs-16 ms-2" />{" "}
                      Next
                    </button>
                  </div>
                </th>
              </tr>
            </tfoot>
          </table>
        </div>
      </>
    );
  }
}

export default withRouter(WorkExperience);
