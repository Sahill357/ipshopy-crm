import React, { Component } from 'react';
import Select from 'react-select';
import withRouter from "../../Utils/withRouter";
import Swal from "sweetalert2";
import axios from "axios";
import { ConfigContext } from "../../Context/ConfigContext";


// Sample blood group options
const bloodGroupOptions = [
  { value: 'A+', label: 'A+' },
  { value: 'B+', label: 'B+' },
  // Add more options as needed
];

const designationOption = [
  { value: 'Software Developer', label: 'Software Developer' },
  { value: 'Frontend Engineer', label: 'Frontend Engineer' },
  // Add more options as needed
];
const genderOptions = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
  { value: 'Non-Binary', label: 'Non-Binary' },
  // Add more options as needed
];
const employeeCategoryOptions = [
  { value: 'Skilled', label: 'Skilled' },
  { value: 'UnSkilled', label: 'UnSkilled' },

  // Add more options as needed
];
const reportingManagerOption = [
  { value: 'Skilled', label: 'Skilled' },
  { value: 'UnSkilled', label: 'UnSkilled' },

  // Add more options as needed
];
const employeeTypeOption = [
  { value: 'Skilled', label: 'Skilled' },
  { value: 'UnSkilled', label: 'UnSkilled' },

  // Add more options as needed
];

class PersonalDetails extends Component {
  static contextType = ConfigContext;
  constructor(props) {
    super(props);

    // Initial state to store form data and validation errors
    this.state = {
      blood_Group: '',
      employee_Code: '',
      designation: '',
      employee_Category: '',
      employee_Type: '',
      permanent_Address: '',
      pinCode: '',
      reporting_Manager: '',
      employee_Name: '',
      date_Of_Birth: '',
      date_Of_Joining: '',
      email: '',
      mobile_Number: '',
      enter_City: '',
      enter_State: '',
      current_Address: '',
      errors: {} // Store validation errors
    };
  }
  componentDidMount() {
    this.setState({ loadingList: true }, (prevState) => {
      this.GetList();
    });
  }


  // Handler function for form submission
  handleSubmit = (e) => {
    e.preventDefault();
    const { apiURL, apiHeaderJSON } = this.context;
    const headers = apiHeaderJSON;
    const employee_id = this.props.params.employee_id;
    var formData = {
      employee_id: employee_id,
      blood_Group: this.state.blood_Group,
      employee_Code: this.state.employee_Code,
      designation: this.state.designation,
      employee_Category: this.state.employee_Category,
      employee_Type: this.state.employee_Type,
      permanent_Address: this.state.permanent_Address,
      pinCode: this.state.pinCode,
      reporting_Manager: this.state.reporting_Manager,
      employee_Name: this.state.employee_Name,
      date_Of_Birth: this.state.date_Of_Birth,
      date_Of_Joining: this.state.date_Of_Joining,
      email: this.state.email,
      mobile_Number: this.state.mobile_Number,
      enter_City: this.state.enter_City,
      enter_State: this.state.enter_State,
      current_Address: this.state.current_Address,
    }


    axios.post(`${apiURL}Employees/CreateEmployeeQualification`, formData, { headers }).then((response) => {
      console.log(response, "response");
      const { success } = response.data;
      if (success === true) {
        this.setState({
          blood_Group: '',
      employee_Code: '',
      designation: '',
      employee_Category: '',
      employee_Type: '',
      permanent_Address: '',
      pinCode: '',
      reporting_Manager: '',
      employee_Name: '',
      date_Of_Birth: '',
      date_Of_Joining: '',
      email: '',
      mobile_Number: '',
      enter_City: '',
      enter_State: '',
      current_Address: '',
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
      <div>
        <h5>
          Personal Details
          <span
            style={{
              color: "blue",
              marginLeft: "5px",
              borderRadius: "50%",
              background: "#f0f8ff",
              padding: "2px 6px",
              display: "inline-block",
              textAlign: "center",
              width: "20px",
              height: "20px",
              lineHeight: "20px",
            }}
          >
            *
          </span>
        </h5>
        <p className="text-muted">
          Fill all information below
        </p>


        <div className="container mt-2">
          <form onSubmit={this.handleSubmit}>



            {/* First Column */}
            <div className="row">

              <div className="col-md-6 mb-3">
                <label htmlFor="employee_Code" className="form-label">Employee Code:</label>
                <input
                  type="text"
                  id="employee_Code"
                  name="employee_Code"
                  value={this.state.employee_Code}
                  onChange={this.handleInputChange}
                  className={`form-control ${errors.employee_Code ? 'is-invalid' : ''}`}
                  placeholder="Enter Employee Code:"
                  required
                />
                {errors.employee_Code && <div className="invalid-feedback">{errors.employee_Code}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label htmlFor="employee_Type" className="form-label">Profile Picture:</label>
                <input
                  type="file"
                  id="employee_Type"
                  name="employee_Type"
                  value={this.state.employee_Type}
                  onChange={this.handleInputChange}
                  className={`form-control ${errors.employee_Type ? 'is-invalid' : ''}`}
                  placeholder="Enter Employee Type"
                  required
                />
                {errors.employee_Type && <div className="invalid-feedback">{errors.employee_Type}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label htmlFor="designation" className="form-label">Select Designation:</label>
                <Select
                  id="designation"
                  name="designation"
                  value={designationOption.find(option => option.value === this.state.designation)}
                  onChange={(selectedOption) => this.handleSelectChange('designation', selectedOption)}
                  options={designationOption}
                  placeholder="Select Your Designation"
                  required
                />
                {errors.designation && <div className="text-danger">{errors.designation}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label htmlFor="reporting_Manager" className="form-label">Reporting Manager:</label>
                <Select
                  id="reporting_Manager"
                  name="reporting_Manager"
                  value={reportingManagerOption.find(option => option.value === this.state.reporting_Manager)}
                  onChange={(selectedOption) => this.handleSelectChange('reporting_Manager', selectedOption)}
                  options={reportingManagerOption}
                  placeholder="Select Your Reporting Manager"
                  required
                />
                {errors.reporting_Manager && <div className="text-danger">{errors.reporting_Manager}</div>}
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="employee_Name" className="form-label">Employee Name:</label>
                <input
                  type="text"
                  id="employee_Name"
                  name="employee_Name"
                  value={this.state.employee_Name}
                  onChange={this.handleInputChange}
                  className={`form-control ${errors.employee_Name ? 'is-invalid' : ''}`}
                  placeholder="Enter Employee Name"
                  required
                />
                {errors.employee_Name && <div className="invalid-feedback">{errors.employee_Name}</div>}
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="email" className="form-label">Email Address:</label>
                <input
                  type="text"
                  id="email"
                  name="email"
                  value={this.state.email}
                  onChange={this.handleInputChange}
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="Enter Email Address"
                  required
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label htmlFor="date_Of_Joining" className="form-label">Date Of Joining:</label>
                <input
                  type="date"
                  id="date_Of_Joining"
                  name="date_Of_Joining"
                  value={this.state.date_Of_Joining}
                  onChange={this.handleInputChange}
                  className={`form-control ${errors.date_Of_Joining ? 'is-invalid' : ''}`}
                  placeholder="Enter Date Of Joining"
                  required
                />
                {errors.date_Of_Joining && <div className="invalid-feedback">{errors.date_Of_Joining}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label htmlFor="date_Of_Birth" className="form-label">Date Of Birth:</label>
                <input
                  type="date"
                  id="date_Of_Birth"
                  name="date_Of_Birth"
                  value={this.state.date_Of_Birth}
                  onChange={this.handleInputChange}
                  className={`form-control ${errors.date_Of_Birth ? 'is-invalid' : ''}`}
                  placeholder="Enter Date Of Birth"
                  required
                />
                {errors.date_Of_Birth && <div className="invalid-feedback">{errors.date_Of_Birth}</div>}
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="mobile_Number" className="form-label">Mobile Number:</label>
                <input
                  type="number"
                  id="mobile_Number"
                  name="mobile_Number"
                  value={this.state.mobile_Number}
                  onChange={this.handleInputChange}
                  className={`form-control ${errors.mobile_Number ? 'is-invalid' : ''}`}
                  placeholder="Enter Mobile Number"
                  required
                />
                {errors.mobile_Number && <div className="invalid-feedback">{errors.mobile_Number}</div>}
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="gender" className="form-label"> Gender:</label>
                <Select
                  id="gender"
                  name="gender"
                  value={genderOptions.find(option => option.value === this.state.gender)}
                  onChange={(selectedOption) => this.handleSelectChange('gender', selectedOption)}
                  options={genderOptions}
                  placeholder="Select Your Gender"
                  required
                />
                {errors.gender && <div className="text-danger">{errors.gender}</div>}
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="blood_Group" className="form-label">Select Blood Group:</label>
                <Select
                  id="blood_Group"
                  name="blood_Group"
                  value={bloodGroupOptions.find(option => option.value === this.state.blood_Group)}
                  onChange={(selectedOption) => this.handleSelectChange('blood_Group', selectedOption)}
                  options={bloodGroupOptions}
                  placeholder="Select Blood Group"
                  required
                />
                {errors.blood_Group && <div className="text-danger">{errors.blood_Group}</div>}
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="employee_Category" className="form-label">Employee Category:</label>
                <Select
                  id="employee_Category"
                  name="employee_Category"
                  value={employeeCategoryOptions.find(option => option.value === this.state.employee_Category)}
                  onChange={(selectedOption) => this.handleSelectChange('employee_Category', selectedOption)}
                  options={employeeCategoryOptions}
                  placeholder="Select Employee Category"
                  required
                />
                {errors.employee_Category && <div className="text-danger">{errors.employee_Category}</div>}
              </div>
            </div>

            {/* Second Column */}
            <div className="row">
              {/* <div className="col-md-6 mb-3">
                <label htmlFor="employeeType" className="form-label">Employee Type:</label>
                <input
                  type="text"
                  id="employeeType"
                  name="employeeType"
                  value={this.state.employeeType}
                  onChange={this.handleInputChange}
                  className={`form-control ${errors.employeeType ? 'is-invalid' : ''}`}
                  placeholder="Enter Employee Type"
                  required
                />
                {errors.employeeType && <div className="invalid-feedback">{errors.employeeType}</div>}
              </div> */}
              <div className="col-md-6 mb-3">
                <label htmlFor="employee_Type" className="form-label">Employee Type:</label>
                <Select
                  id="employee_Type"
                  name="employee_Type"
                  value={employeeTypeOption.find(option => option.value === this.state.employee_Type)}
                  onChange={(selectedOption) => this.handleSelectChange('employee_Type', selectedOption)}
                  options={employeeTypeOption}
                  placeholder="Select Your Employee Type"
                  required
                />
                {errors.employee_Type && <div className="text-danger">{errors.employee_Type}</div>}
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="enter_City" className="form-label"> Your City:</label>
                <input
                  type="text"
                  id="pinCode"
                  name="enter_City"
                  value={this.state.enter_City}
                  onChange={this.handleInputChange}
                  className={`form-control ${errors.enter_City ? 'is-invalid' : ''}`}
                  placeholder="Enter Your City"
                  required
                />
                {errors.enter_City && <div className="invalid-feedback">{errors.enter_City}</div>}
              </div>

            </div>


            {/* Third Column */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="pinCode" className="form-label">Pin Code:</label>
                <input
                  type="text"
                  id="pinCode"
                  name="pinCode"
                  value={this.state.pinCode}
                  onChange={this.handleInputChange}
                  className={`form-control ${errors.pinCode ? 'is-invalid' : ''}`}
                  placeholder="Enter Pin Code"
                  required
                />
                {errors.pinCode && <div className="invalid-feedback">{errors.pinCode}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label htmlFor="enter_State" className="form-label">State:</label>
                <input
                  type="text"
                  id="enter_State"
                  name="enter_State"
                  value={this.state.enter_State}
                  onChange={this.handleInputChange}
                  className={`form-control ${errors.enter_State ? 'is-invalid' : ''}`}
                  placeholder="Enter State"
                  required
                />
                {errors.enter_State && <div className="invalid-feedback">{errors.enter_State}</div>}
              </div>



            </div>

            {/* Fourth Column */}
            <div className="row">


              <div className="col-md-6 mb-3">
                <label htmlFor="permanent_Address" className="form-label">Employee Permanent Address:</label>
                <textarea
                  id="permanent_Address"
                  name="permanent_Address"
                  value={this.state.permanent_Address}
                  onChange={this.handleInputChange}
                  className={`form-control ${errors.permanent_Address ? 'is-invalid' : ''}`}
                  placeholder="Enter Employee Permanent Address"
                  required
                ></textarea>
                {errors.permanent_Address && <div className="invalid-feedback">{errors.permanent_Address}</div>}
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="current_Address" className="form-label">Employee Current Address:</label>
                <textarea
                  id="current_Address"
                  name="current_Address"
                  value={this.state.current_Address}
                  onChange={this.handleInputChange}
                  className={`form-control ${errors.current_Address ? 'is-invalid' : ''}`}
                  placeholder="Enter Employee Current Address"
                  required
                ></textarea>
                {errors.current_Address && <div className="invalid-feedback">{errors.current_Address}</div>}
              </div>


            </div>

            <div className="mt-4" style={{ float: "right" }}>
              <button type="submit" className="btn btn-success btn-label waves-effect right waves-light">
                <i className="bx bx-save label-icon align-middle fs-16 ms-2" /> Save
              </button>
            </div>
          </form>


        </div>
      </div>
    );
  }
}

export default withRouter(PersonalDetails);
