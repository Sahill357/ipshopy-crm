import React, { Component } from 'react';
import Select from 'react-select';
import withRouter from "../../Utils/withRouter";
import axios from "axios";
import Swal from "sweetalert2";
import { ConfigContext } from "../../Context/ConfigContext";

// Sample blood group options
const bloodGroupOptions = [
  { value: 'A+', label: 'A+' },
  { value: 'B+', label: 'B+' },
  // Add more options as needed
];

class IdDetails extends Component {
  static contextType = ConfigContext;
  constructor(props) {
    super(props);

    // Initial state to store form data and validation errors
    this.state = {
      pan_Card_No: '',
      aadhar_Card_No: '',
      name_As_Per_Aadhar: '',
      driving_License_No: '',
      driving_License_Expiry_Date: '',
      paasport_No: '',
      country_Issue: '',
      paasport_Expiry_Date: '',
      visa_Country: '',
      visa_Number: '',
      visa_Expiry_Date: '',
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
        pan_Card_No: this.state.pan_Card_No,
        aadhar_Card_No: this.state.aadhar_Card_No,
        name_As_Per_Aadhar: this.state.name_As_Per_Aadhar,
        driving_License_No: this.state.driving_License_No,
        driving_License_Expiry_Date: this.state.driving_License_Expiry_Date,
        country_Issue: this.state.country_Issue,
        paasport_Expiry_Date: this.state.paasport_Expiry_Date,
        paasport_No: this.state.paasport_No,
        visa_Country: this.state.visa_Country,
        visa_Number: this.state.visa_Number,
        visa_Expiry_Date: this.state.visa_Expiry_Date,
         
      }
  
  
      axios.post(`${apiURL}Employees/CreateEmployeeQualification`, formData, { headers }).then((response) => {
        console.log(response, "response");
        const { success } = response.data;
        if (success === true) {
          this.setState({
            pan_Card_No: '',
            aadhar_Card_No: '',
            name_As_Per_Aadhar: '',
            driving_License_No: '',
            driving_License_Expiry_Date: '',
            country_Issue: '',
            paasport_Expiry_Date: '',
            paasport_No: '',
            visa_Country: '',
            visa_Number: '',
            visa_Expiry_Date: '',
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
    Documents{" "}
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
              <label htmlFor="pan_Card_No" className="form-label">Pan Card Number:</label>
              <input
                type="text"
                id="pan_Card_No"
                name="pan_Card_No"
                value={this.state.pan_Card_No}
                onChange={this.handleInputChange}
                className={`form-control ${errors.pan_Card_No ? 'is-invalid' : ''}`}
                placeholder="Enter Pan Card Number"
                required
              />
              {errors.pan_Card_No && <div className="invalid-feedback">{errors.pan_Card_No}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="aadhar_Card_No" className="form-label">Aadhar Card Number:</label>
              <input
                type="text"
                id="aadhar_Card_No"
                name="aadhar_Card_No"
                value={this.state.aadhar_Card_No}
                onChange={this.handleInputChange}
                className={`form-control ${errors.aadhar_Card_No ? 'is-invalid' : ''}`}
                placeholder="Enter Aadhar Card Number"
                required
              />
              {errors.aadhar_Card_No && <div className="invalid-feedback">{errors.aadhar_Card_No}</div>}
            </div>
          </div>

          {/* Second Column */}
          <div className="row">
            

            <div className="col-md-6 mb-3">
              <label htmlFor="driving_License_No" className="form-label">Driving License Number:</label>
              <input
                type="text"
                id="driving_License_No"
                name="driving_License_No"
                value={this.state.driving_License_No}
                onChange={this.handleInputChange}
                className={`form-control ${errors.driving_License_No ? 'is-invalid' : ''}`}
                placeholder="Enter Driving License Number "
                required
              />
              {errors.driving_License_No && <div className="invalid-feedback">{errors.driving_License_No}</div>}
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="driving_License_Expiry_Date" className="form-label">Driving License Expiry Date:</label>
              <input
                type="date"
                id="driving_License_Expiry_Date"
                name="driving_License_Expiry_Date"
                value={this.state.driving_License_Expiry_Date}
                onChange={this.handleInputChange}
                className={`form-control ${errors.driving_License_Expiry_Date ? 'is-invalid' : ''}`}
                placeholder="Enter Driving license Expiry Date"
                required
              />
              {errors.driving_License_Expiry_Date && <div className="invalid-feedback">{errors.driving_License_Expiry_Date}</div>}
            </div>

          </div>
          

          {/* Third Column */}
          <div className="row">
           
          
           
            <div className="col-md-6 mb-3">
              <label htmlFor="paasport_No" className="form-label">Passport Number:</label>
              <input
                type="date"
                id="paasport_No"
                name="paasport_No"
                value={this.state.paasport_No}
                onChange={this.handleInputChange}
                className={`form-control ${errors.paasport_No ? 'is-invalid' : ''}`}
                placeholder="Enter Your Passport Number"
                required
              />
              {errors.paasport_No && <div className="invalid-feedback">{errors.paasport_No}</div>}
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="paasport_Expiry_Date" className="form-label">Passport Expiry Date:</label>
              <input
                type="date"
                id="paasport_Expiry_Date"
                name="paasport_Expiry_Date"
                value={this.state.paasport_Expiry_Date}
                onChange={this.handleInputChange}
                className={`form-control ${errors.paasport_Expiry_Date ? 'is-invalid' : ''}`}
                placeholder="Enter Passport Expiry Date"
                required
              />
              {errors.paasport_Expiry_Date && <div className="invalid-feedback">{errors.paasport_Expiry_Date}</div>}
            </div>
            </div>
          
           {/* Fourth Column */}
           <div className="row">
           

            <div className="col-md-6 mb-3">
              <label htmlFor="country_Issue" className="form-label">Country Issue:</label>
              <input
                type="number"
                id="country_Issue"
                name="country_Issue"
                value={this.state.country_Issue}
                onChange={this.handleInputChange}
                className={`form-control ${errors.country_Issue ? 'is-invalid' : ''}`}
                placeholder="Enter Country Issue"
                required
              />
              {errors.country_Issue && <div className="invalid-feedback">{errors.country_Issue}</div>}
            </div>

            
            <div className="col-md-6 mb-3">
              <label htmlFor="name_As_Per_Aadhar" className="form-label">Name(As Per Aadhar):</label>
              <input
                type="text"
                id="name_As_Per_Aadhar"
                name="name_As_Per_Aadhar"
                value={this.state.name_As_Per_Aadhar}
                onChange={this.handleInputChange}
                className={`form-control ${errors.name_As_Per_Aadhar ? 'is-invalid' : ''}`}
                placeholder="Enter Your Name    "
                required
              />
              {errors.name_As_Per_Aadhar && <div className="invalid-feedback">{errors.name_As_Per_Aadhar}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="visa_Country" className="form-label">Visa Country:</label>
              <input
                type="text"
                id="visa_Country"
                name="visa_Country"
                value={this.state.visa_Country}
                onChange={this.handleInputChange}
                className={`form-control ${errors.visa_Country ? 'is-invalid' : ''}`}
                placeholder="Enter Visa Country"
                required
              />
              {errors.visa_Country && <div className="invalid-feedback">{errors.visa_Country}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="visa_Number" className="form-label">Visa Number:</label>
              <input
                type="number"
                id="visa_Number"
                name="visa_Number"
                value={this.state.visa_Number}
                onChange={this.handleInputChange}
                className={`form-control ${errors.visa_Number ? 'is-invalid' : ''}`}
                placeholder="Enter Visa Number"
                required
              />
              {errors.visa_Number && <div className="invalid-feedback">{errors.visa_Number}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="visa_Expiry_Date" className="form-label">Visa Expiry Date:</label>
              <input
                type="date"
                id="visa_Expiry_Date"
                name="visa_Expiry_Date"
                value={this.state.visa_Expiry_Date}
                onChange={this.handleInputChange}
                className={`form-control ${errors.visa_Expiry_Date ? 'is-invalid' : ''}`}
                placeholder="Enter Visa Expiry Date"
                required
              />
              {errors.visa_Expiry_Date && <div className="invalid-feedback">{errors.visa_Expiry_Date}</div>}
            </div>
            
            </div>

        </form>
        <div className="d-flex justify-content-end" >
              <button type="submit" className="btn btn-success btn-label waves-effect right waves-light">
                <i className="bx bx-save label-icon align-middle fs-16 ms-2" /> Save
              </button>
            </div>
      </div>
      </div>
    );
  }
}

export default withRouter(IdDetails);


