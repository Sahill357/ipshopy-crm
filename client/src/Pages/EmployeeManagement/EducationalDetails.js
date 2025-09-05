import React, { Component } from 'react';
import Select from 'react-select';
import withRouter from "../../Utils/withRouter";
import Swal from "sweetalert2";
import axios from "axios";
import { ConfigContext } from "../../Context/ConfigContext";
import { NavLink } from "react-router-dom";

// const Qualification = [
//   { value: 'B.com', label: 'B.com' },
//   { value: 'm.com', label: 'm.com' },
//   { value: 'BSC', label: 'BSC' },
//   { value: 'MSC', label: 'MSC' },
//   { value: 'B.teck', label: 'B.teck' },
//   { value: 'M.teck', label: 'M.teck' },
//   // Add more options as needed
// ];

class EducationalDetails extends Component {
  static contextType = ConfigContext;
  constructor(props) {
    super(props);

    // Initial state to store form data and validation errors
    this.state = {
      employee_degree: '',
      institute_university: '',
      year_of_passout: '',
      percentage_grade: '',
      employee_qualification_document: '',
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
      errors: { ...prevState.errors, [name]: '', },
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
      employee_degree: this.state.employee_degree,
      institute_university: this.state.institute_university,
      year_of_passout: this.state.year_of_passout,
      percentage_grade: this.state.percentage_grade,
      employee_qualification_document: this.state.employee_qualification_document,
    }


    axios.post(`${apiURL}Employees/CreateEmployeeQualification`, formData, { headers }).then((response) => {
      console.log(response, "response");
      const { success } = response.data;
      if (success === true) {
        this.setState({
          employee_degree: '',
          institute_university: '',
          year_of_passout: '',
          percentage_grade: '',
          employee_qualification_document: '',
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
      .get(`${apiURL}Employees/GetEmployeeQualifications`, {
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
          employee_qualification_id: id,
        };
        axios
          .post(`${apiURL}Employees/DeleteEmployeeQualification`, formData, { headers })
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
        <div className='d-flex justify-content-between align-itmes-center'>
          <h5> Educational Details List</h5>
          <div>
            {/* Grids in modals */}
            <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#EducationalDetails">
              <i className="ri-menu-add-fill" style={{ fontSize: "16px" }} />
            </button>
            <div className="modal fade" id="EducationalDetails" tabIndex={-1} aria-labelledby="exampleModalgridLabel" aria-modal="true">
              <div className="modal-dialog modal-lg">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title" id="exampleModalgridLabel">Add Educational Details</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                  </div>
                  <div className="modal-body">
                    <div className="container mt-2">
                      <form>

                        <div className="row">

                          <div className="col-md-6 mb-3">
                            <label htmlFor="employee_degree" className="form-label">Qualification:</label>
                            <input
                              type="text"
                              id="employee_degree"
                              name="employee_degree"
                              value={this.state.employee_degree}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.employee_degree ? 'is-invalid' : ''}`}
                              placeholder="Enter Qualification:"
                              required
                            />
                            {errors.employee_degree && <div className="invalid-feedback">{errors.employee_degree}</div>}
                          </div>

                          <div className="col-md-6 mb-3">
                            <label htmlFor="employeeCategory" className="form-label">Institute/University:</label>
                            <input
                              type="text"
                              id="institute_university"
                              name="institute_university"
                              value={this.state.institute_university}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.institute_university ? 'is-invalid' : ''}`}
                              placeholder="Enter Institute/institute_university"
                              required
                            />
                            {errors.institute_university && <div className="invalid-feedback">{errors.institute_university}</div>}
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <label htmlFor="year_of_passout" className="form-label">Year Of Passing:</label>
                            <input
                              type="date"
                              id="year_of_passout"
                              name="year_of_passout"
                              value={this.state.year_of_passout}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.year_of_passout ? 'is-invalid' : ''}`}
                              placeholder="Enter year Of Passing"
                              required
                            />
                            {errors.year_of_passout && <div className="invalid-feedback">{errors.year_of_passout}</div>}
                          </div>

                          <div className="col-md-6 mb-3">
                            <label htmlFor="percentage_grade" className="form-label">Percentage Grade:</label>
                            <input
                              type="number"
                              id="percentage_grade"
                              name="percentage_grade"
                              value={this.state.percentage_grade}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.percentage_grade ? 'is-invalid' : ''}`}
                              placeholder="Enter Your percentage_grade"
                              required
                            />
                            {errors.percentage_grade && <div className="invalid-feedback">{errors.percentage_grade}</div>}
                          </div>
                          <div className="col-md-6 mb-3">
                            <label htmlFor="employee_qualification_document" className="form-label">Employee Qualification Document:</label>
                            <input
                              type="file"
                              id="employee_qualification_document"
                              name="employee_qualification_document"
                              value={this.state.employee_qualification_document}
                              onChange={this.handleInputChange}
                              className={`form-control ${errors.employee_qualification_document ? 'is-invalid' : ''}`}
                              placeholder="Enter Your employee_qualification_document"
                              required
                            />
                            {errors.employee_qualification_document && <div className="invalid-feedback">{errors.employee_qualification_document}</div>}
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
                <th>Enter Qualification</th>
                <th>Institute</th>
                <th>Year Of Passing</th>
                <th>percentage Grade</th>
                <th>Qualification Document</th>

                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {this.state.rows.map((row) => {
                return (
                  <tr key={row.employee_qualification_id}>
                    <td>{row.employee_degree}</td>

                    <td>{row.institute_university}</td>
                    <td>{row.year_of_passout}</td>
                    <td>{row.percentage_grade}</td>
                    <td>{row.employee_qualification_document}</td>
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
                          this.handleDelete(row.employee_qualification_id)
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

export default withRouter(EducationalDetails);
