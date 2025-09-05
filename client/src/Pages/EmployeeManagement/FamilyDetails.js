import React, { Component } from 'react';
import Select from 'react-select';
import withRouter from "../../Utils/withRouter";
import axios from "axios";
import Swal from "sweetalert2";
import { ConfigContext } from "../../Context/ConfigContext";


// Relation options
const relationOptions = [
    { value: 'Brother', label: 'Brother' },
    { value: 'Sister', label: 'Sister' },
    // Add more options as needed
  ];

  const emergencyContactPerson = [
    { value: 'Brother', label: 'Brother' },
    { value: 'Sister', label: 'Sister' },
    { value: 'Mom', label: 'Mom' },
    { value: 'Dad', label: 'Dad' },
    { value: 'Cousin', label: 'Cousin' },
    // Add more options as needed
  ];

  const isDependent = [
    { value: 'Yes', label: 'Yes' },
    { value: 'No', label: 'No' },
    // Add more options as needed
  ];
  const genderOptions = [
    { value: 'Male', label: 'Male' },
    { value: 'Female', label: 'Female' },
    { value: 'Non-Binary', label: 'Non-Binary' },
    // Add more options as needed
  ];

class FamilyDetails extends Component {
  static contextType = ConfigContext;
  constructor(props) {
    super(props);

    // Initial state to store form data and validation errors
    this.state = {
      family_Member_Name: '',
      relation: '',
      emergency_Contact_Person: '',
      is_Dependend: '',
      date_Of_Birth: '',
      gender: '',
      mobile_Number: '',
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
    family_Member_Name: this.state.family_Member_Name,
    relation: this.state.relation,
    emergency_Contact_Person: this.state.emergency_Contact_Person,
    is_Dependend: this.state.is_Dependend,
    date_Of_Birth: this.state.date_Of_Birth,
    gender: this.state.gender,
    mobile_Number: this.state.mobile_Number,
  
  }
  axios.post(`${apiURL}Employees/CreateEmployeeQualification`, formData, { headers }).then((response) => {
    console.log(response, "response");
    const { success } = response.data;
    if (success === true) {
      this.setState({
        family_Member_Name: '',
        relation: '',
        emergency_Contact_Person: '',
        is_Dependend: '',
        date_Of_Birth: '',
        gender: '',
        mobile_Number: '',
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
    if (!this.state.familyMemberName) {
      errors.familyMemberName = 'family  MemberName is required';
    }

    if (!this.state.relation) {
      errors.relation = 'relation is required';
    }

    if (!this.state.emergencyContactPerson) {
      errors.emergencyContactPerson = 'emergency Contact Person is required';
    }

    if (!this.state.isDependend) {
      errors.isDependend = 'Dependend is required';
    }
 

    return errors;
  };

  render() {
    const { errors } = this.state;

    return (
      <div>
      <h5>
      Family Details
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
              <label htmlFor="family_Member_Name" className="form-label">Family Member Name:</label>
              <input
                type="text"
                id="family_Member_Name"
                name="family_Member_Name"
                value={this.state.family_Member_Name}
                onChange={this.handleInputChange}
                className={`form-control ${errors.family_Member_Name ? 'is-invalid' : ''}`}
                placeholder="Enter Family Member Name"
                required
              />
              {errors.family_Member_Name && <div className="invalid-feedback">{errors.family_Member_Name}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="relation" className="form-label">  Relation:</label>
              <Select
                id="relation"
                name="relation"
                value={relationOptions.find(option => option.value === this.state.relation)}
                onChange={(selectedOption) => this.handleSelectChange('relation', selectedOption)}
                options={relationOptions}
                placeholder="Select Relation"
                required
              />
              {errors.relation && <div className="text-danger">{errors.relation}</div>}
            </div>
            <div className="col-md-6 mb-3">
                <label htmlFor="dateOfBirth" className="form-label">Date Of Birth:</label>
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
                <label htmlFor="gender" className="form-label"> Gender:</label>
                <Select
                  id="gender"
                  name="gender"
                  value={genderOptions.find(option => option.value === this.state.gender)}
                  onChange={(selectedOption) => this.handleSelectChange('gender', selectedOption)}
                  options={genderOptions}
                  placeholder="Select your Gender"
                  required
                />
                {errors.gender && <div className="text-danger">{errors.gender}</div>}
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
              <label htmlFor="emergency_Contact_Person" className="form-label">  Emergency Contact Person:</label>
              <Select
                id="emergency_Contact_Person"
                name="emergency_Contact_Person"
                value={emergencyContactPerson.find(option => option.value === this.state.emergency_Contact_Person)}
                onChange={(selectedOption) => this.handleSelectChange('relation', selectedOption)}
                options={emergencyContactPerson}
                placeholder="Select Emergency Contact Person"
                required
              />
              {errors.emergency_Contact_Person && <div className="text-danger">{errors.emergency_Contact_Person}</div>}
            </div>
          </div>

          {/* Second Column */}
          <div className="row">
         

            <div className="col-md-6 mb-3">
              <label htmlFor="is_Dependend" className="form-label"> Dependent:</label>
              <Select
                id="is_Dependend"
                name="is_Dependend"
                value={isDependent.find(option => option.value === this.state.is_Dependend)}
                onChange={(selectedOption) => this.handleSelectChange('relation', selectedOption)}
                options={isDependent}
                placeholder="Select Dependent"
                required
              />
              {errors.is_Dependend && <div className="text-danger">{errors.is_Dependend}</div>}
            </div>
          </div>
          

          <div className="d-flex justify-content-end" style={{marginTop:"213px"}}>
            <button type="submit" className="btn btn-success btn-label waves-effect right waves-light">
                <i className="bx bx-save label-icon align-middle fs-16 ms-2" /> Save </button>
        </div>

        </form>
       
      </div>
      </div>
    );
  }
}

export default withRouter(FamilyDetails);
