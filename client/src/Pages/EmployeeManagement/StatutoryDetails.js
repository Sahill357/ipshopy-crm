import React, { Component } from 'react';
import Select from 'react-select';
import withRouter from "../../Utils/withRouter";



const locationOptions = [
  { value: 'Mumbai', label: 'Mumbai' },
  { value: 'Banglore', label: 'Banglore' },
  { value: 'Chennai', label: 'Chennai' },
  { value: 'Hyderabad', label: 'Hyderabad' },
  { value: 'Delhi', label: 'Delhi' },
  { value: 'Puna', label: 'Puna' },
  // Add more options as needed
];

// Sample blood group options
const PFApplicable = [
  { value: 'Yes', label: 'Yes' },
  { value: 'No', label: 'No' },
  // Add more options as needed
];

const ESICApplicable = [
    { value: 'Yes', label: 'Yes' },
    { value: 'No', label: 'No' },
    // Add more options as needed
  ];

  const GRATUTYApplicable = [
    { value: 'Yes', label: 'Yes' },
    { value: 'No', label: 'No' },
    // Add more options as needed
  ];

  const PTApplicable = [
    { value: 'Yes', label: 'Yes' },
    { value: 'No', label: 'No' },
    // Add more options as needed
  ];

class StatutoryDetails extends Component {
  constructor(props) {
    super(props);

    // Initial state to store form data and validation errors
    this.state = {
      pfLocation: '',
      esicLocation: '',
      esicSubcode: '',
      pfApplicable: '',
      esicApplicable: '',
      gratutyApplicable: '',
      ptApplicable: '',
      pfNumber: '',
      uanNumber: '',
      eaicNumber: '',
      errors: {} // Store validation errors
    };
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

    // Validate the form
    const errors = this.validateForm();

    if (Object.keys(errors).length === 0) {
      // Form is valid, perform further actions with the form data here

      // Example: Log the form data
      console.log('Form Data:', this.state);
    } else {
      // Form is not valid, update state with errors
      this.setState({ errors });
    }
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
      Statutory Details{" "}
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
              <label htmlFor="pfApplicable" className="form-label">PF Applicable:</label>
              <Select
                id="pfApplicable"
                name="pfApplicable"
                value={PFApplicable.find(option => option.value === this.state.PFApplicable)}
                onChange={(selectedOption) => this.handleSelectChange('PFApplicable', selectedOption)}
                options={PFApplicable}
                placeholder="Select PF Applicable"
                required
              />
              {errors.pfApplicable && <div className="text-danger">{errors.pfApplicable}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="pfNumber" className="form-label">PF Number:</label>
              <input
                type="number"
                id="pfNumber"
                name="pfNumber"
                value={this.state.pfNumber}
                onChange={this.handleInputChange}
                className={`form-control ${errors.pfNumber ? 'is-invalid' : ''}`}
                placeholder="Enter PF Number"
                required
              />
              {errors.pfNumber && <div className="invalid-feedback">{errors.pfNumber}</div>}
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="esicApplicable" className="form-label">ESIC Applicable:</label>
              <Select
                id="esicApplicable"
                name="esicApplicable"
                value={ESICApplicable.find(option => option.value === this.state.ESICApplicable)}
                onChange={(selectedOption) => this.handleSelectChange('ESICApplicable', selectedOption)}
                options={ESICApplicable}
                placeholder="Select ESIC Applicable"
                required
              />
              {errors.esicApplicable && <div className="text-danger">{errors.esicApplicable}</div>}
            </div>

             
            <div className="col-md-6 mb-3">
              <label htmlFor="esicNumber" className="form-label">ESIC Number:</label>
              <input
                type="number"
                id="esicNumber"
                name="esicNumber"
                value={this.state.esicNumber}
                onChange={this.handleInputChange}
                className={`form-control ${errors.esicNumber ? 'is-invalid' : ''}`}
                placeholder="Enter ESIC Number"
                required
              />
              {errors.esicNumber && <div className="invalid-feedback">{errors.esicNumber}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="esicLocation" className="form-label">ESIC Location:</label>
              <input
                type="text"
                id="esicLocation"
                name="esicLocation"
                value={this.state.esicLocation}
                onChange={this.handleInputChange}
                className={`form-control ${errors.esicLocation ? 'is-invalid' : ''}`}
                placeholder="Enter ESIC Location"
                required
              />
              {errors.esicLocation && <div className="invalid-feedback">{errors.esicLocation}</div>}
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="esicSubcode" className="form-label">ESIC Subcode:</label>
              <input
                type="text"
                id="esicSubcode"
                name="esicSubcode"
                value={this.state.esicSubcode}
                onChange={this.handleInputChange}
                className={`form-control ${errors.esicSubcode ? 'is-invalid' : ''}`}
                placeholder="Enter ESIC Subcode"
                required
              />
              {errors.esicSubcode && <div className="invalid-feedback">{errors.esicSubcode}</div>}
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="ptApplicable" className="form-label">PT Applicable:</label>
              <Select
                id="ptApplicable"
                name="ptApplicable"
                value={PTApplicable.find(option => option.value === this.state.PTApplicable)}
                onChange={(selectedOption) => this.handleSelectChange('PTApplicable', selectedOption)}
                options={PTApplicable}
                placeholder="Select PT Applicable"
                required
              />
              {errors.ptApplicable && <div className="text-danger">{errors.ptApplicable}</div>}
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="ptLocation" className="form-label">PT Location:</label>
              <input
                type="text"
                id="ptLocation"
                name="ptLocation"
                value={this.state.ptLocation}
                onChange={this.handleInputChange}
                className={`form-control ${errors.ptLocation ? 'is-invalid' : ''}`}
                placeholder="Enter ESIC Location"
                required
              />
              {errors.ptLocation && <div className="invalid-feedback">{errors.ptLocation}</div>}
            </div>
          </div>

          {/* Second Column */}
          <div className="row">
           

           

           

            <div className="col-md-6 mb-3">
              <label htmlFor="gratutyApplicable" className="form-label">Gratuty Applicable:</label>
              <Select
                id="gratutyApplicable"
                name="gratutyApplicable"
                value={GRATUTYApplicable.find(option => option.value === this.state.GRATUTYApplicable)}
                onChange={(selectedOption) => this.handleSelectChange('GRATUTYApplicable', selectedOption)}
                options={GRATUTYApplicable}
                placeholder="Select Gratuty Applicable"
                required
              />
              {errors.gratutyApplicable && <div className="text-danger">{errors.gratutyApplicable}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="uanNumber" className="form-label">UAN Number:</label>
              <input
                type="number"
                id="uanNumber"
                name="uanNumber"
                value={this.state.uanNumber}
                onChange={this.handleInputChange}
                className={`form-control ${errors.uanNumber ? 'is-invalid' : ''}`}
                placeholder="Enter UAN Number"
                required
              />
              {errors.uanNumber && <div className="invalid-feedback">{errors.uanNumber}</div>}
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

export default withRouter(StatutoryDetails);
