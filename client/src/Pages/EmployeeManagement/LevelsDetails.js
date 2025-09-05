import React, { Component } from 'react';
import Select from 'react-select';
import withRouter from "../../Utils/withRouter";
import { ConfigContext } from "../../Context/ConfigContext";
import Swal from "sweetalert2";
import axios from "axios";


// Sample blood group options
const locationOptions = [
  { value: 'Mumbai', label: 'Mumbai' },
  { value: 'Banglore', label: 'Banglore' },
  { value: 'Chennai', label: 'Chennai' },
  { value: 'Hyderabad', label: 'Hyderabad' },
  { value: 'Delhi', label: 'Delhi' },
  { value: 'Puna', label: 'Puna' },
  // Add more options as needed
];

const departmentOptions = [
  { value: 'HR Department', label: 'HR Department' },
  { value: 'Account Department', label: 'Account Department' },
  { value: 'IT Department', label: 'IT Department' },
  { value: 'Sale Department', label: 'Sale Department' },
  // Add more options as needed
];
const gradeOptions = [
  { value: 'Employee', label: 'Employee' },
  { value: 'Employeer', label: 'Employeer' },
  
  // Add more options as needed
];
 

class LevelDetails extends Component {
  static contextType = ConfigContext;
  constructor(props) {
    super(props);

    // Initial state to store form data and validation errors
    this.state = {
       location:'',
       department:'',
       grade:'',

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
      location: this.state.location,
      department: this.state.department,
      grade: this.state.grade,
       
    }


    axios.post(`${apiURL}Employees/CreateEmployeeQualification`, formData, { headers }).then((response) => {
      console.log(response, "response");
      const { success } = response.data;
      if (success === true) {
        this.setState({
          location:'',
       department:'',
       grade:'',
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
          Levels Details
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
                <label htmlFor="location" className="form-label"> Location:</label>
                <Select
                  id="location"
                  name="location"
                  value={locationOptions.find(option => option.value === this.state.location)}
                  onChange={(selectedOption) => this.handleSelectChange('location', selectedOption)}
                  options={locationOptions}
                  placeholder="Select Your Location"
                  required
                />
                {errors.location && <div className="text-danger">{errors.location}</div>}
              </div>
            <div className="col-md-6 mb-3">
                <label htmlFor="department" className="form-label"> Department:</label>
                <Select
                  id="department"
                  name="department"
                  value={departmentOptions.find(option => option.value === this.state.department)}
                  onChange={(selectedOption) => this.handleSelectChange('department', selectedOption)}
                  options={departmentOptions}
                  placeholder="Select Your Department"
                  required
                />
                {errors.department && <div className="text-danger">{errors.department}</div>}
              </div>
            <div className="col-md-6 mb-3">
                <label htmlFor="grade" className="form-label"> Grade:</label>
                <Select
                  id="grade"
                  name="grade"
                  value={gradeOptions.find(option => option.value === this.state.grade)}
                  onChange={(selectedOption) => this.handleSelectChange('grade', selectedOption)}
                  options={gradeOptions}
                  placeholder="Select Your Grade"
                  required
                />
                {errors.grade && <div className="text-danger">{errors.grade}</div>}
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

export default withRouter(LevelDetails);
