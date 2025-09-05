import React, { Component } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import { TextBox } from "../../Components/InputElements";
import axios from "axios";
import { ConfigContext } from "../../Context/ConfigContext";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import Select from "react-select";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import copy from 'clipboard-copy';
import Swal from "sweetalert2";
import PageTitle from "../../Components/PageTitle";

class NewLetter extends Component {
  static contextType = ConfigContext;
  constructor(props) {
    super(props);
    this.state = {
      company_letter_content: "",
      previewClicked: false,
      company_letter_id: 0,
      company_letter_title: "",
      company_letter_head: [],
      markings: "0,0,0,0",
      letterhead_url: "",
      company_letter_head_id: 0,
    };
  }
  componentDidMount() {
    this.setState({ loadingList: true }, (prevState) => {
      this.GetLetterHeadsList();
    });
  }
  handleInputChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value,
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { apiURL, apiHeaderJSON } = this.context;
    const headers = apiHeaderJSON;
    var formData = {
      company_letter_title: this.state.company_letter_title,
      company_letter_content: this.state.company_letter_content,
      company_letter_head_id: this.state.company_letter_head_id,
    };
    // return;
    if (this.state.location_id !== 0) {
      formData.location_id = this.state.location_id;
    }

    axios
      .post(`${apiURL}Masters/CreateCompanyLetter`, formData, { headers })
      .then((response) => {
        const { success } = response.data;
        if (success === true && this.state.location_id === 0) {
          this.setState({
            company_letter_title: " ",
            company_letter_content: " ",
          });

          this.setState({ loadingList: true }, (prevState) => { });
          Swal.fire({
            title: `<strong>${response.data.success === true ? "Success" : "Failed"
              }</strong>`,
            text: response.data.message,
            icon: response.data.success === true ? "success" : "error",
            timer: 2000,
            timerProgressBar: true,
            showConfirmButton: false,
          });
        } else {
          Swal.close();
          Swal.fire({
            title: `<strong>${response.data.success === true ? "Success" : "Failed"
              }</strong>`,
            text: response.data.message,
            icon: response.data.success === true ? "success" : "error",
            timer: 2000,
            timerProgressBar: true,
            showConfirmButton: false,
          });
          this.setState({ loadingList: true }, (prevState) => { });
        }
      });
  };

  GetLetterHeadsList = () => {
    const { apiURL, apiHeaderJSON } = this.context;
    const headers = apiHeaderJSON;
    axios
      .get(`${apiURL}Masters/GetLetterHeads`, { headers })
      .then((response) => {
        var data = response.data;
        if (response.data.success === true) {
          this.setState((prevState) => ({
            company_letter_head: data.data.map((row) => ({
              value: row.company_letter_head_id,
              label: row.company_letter_head_name,
              markings: row.markings,
              letterhead_url: row.letterhead_url,
            })),
          }));
        }
      });
  };

  handleEditorChange = (event, editor) => {
    const company_letter_content = editor.getData();
    this.setState({ company_letter_content });
    this.updatePreviewData(company_letter_content);
  };

  handlePreviewClick = () => {
    this.setState({ previewClicked: true });
  };

  updatePreviewData = (company_letter_content) => {
    // You can modify this part based on your specific requirements
    // For simplicity, this example uses the company_letter_content as-is
  };

  handleSelectOption = (e) => {
    this.setState(
      {
        markings: e.markings,
        letterhead_url: e.letterhead_url,
        company_letter_head_id: e.value,
      },
      (prevState) => { }
    );
  };

  handleCopyClick = (code) => {
    copy(code);
    toast.success(`Code Has Been Copied! ${code}`, { autoClose: 1500 });
  };


  render() {
    const { previewClicked } = this.state;
    const letter_markings = this.state.markings.split(",");
    return (
      <>
        <div className="main-content">
          <div className="page-content">
            <div className="container-fluid mt-3">
              <PageTitle title={"New Letter"} primary={`Home`} />
              <div className="d-flex justify-content-end mb-3">
                <button
                  type="button"
                  className="btn btn-primary waves-effect right waves-light btn-label mt-3"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#offcanvasRight"
                  aria-controls="offcanvasRight"
                >
                  <i className="ri-code-s-slash-line label-icon align-middle fs-16" />{" "}
                  Cheat Code
                </button>
              </div>
              <div
                className="offcanvas offcanvas-end"
                tabIndex={-1}
                id="offcanvasRight"
                aria-labelledby="offcanvasRightLabel"
              >
                <div className="offcanvas-header">
                  <h5 id="offcanvasRightLabel"> Cheet Code</h5>
                  <button
                    type="button"
                    className="btn-close text-reset"
                    data-bs-dismiss="offcanvas"
                    aria-label="Close"
                  />
                </div>

                <div className="offcanvas-body">
                  <table class="table table-hover table-bordered border-primary table-nowrap">
                    <thead className="bg-primary text-light bg-gradient">
                      <tr>
                        <th scope="col">Names</th>
                        <th scope="col">Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Employee Name</td>
                        <td onClick={() => this.handleCopyClick("##employee_name##")} style={{cursor:"pointer"}}>##employee_name##</td>
                      </tr>
                      <tr>
                        <td>Department Title</td>
                        <td onClick={() => this.handleCopyClick("##department_title##")} style={{cursor:"pointer"}}>##department_title##</td>
                      </tr>
                      <tr>
                        <td>Designation Title</td>
                        <td onClick={() => this.handleCopyClick("##designation_title##")} style={{cursor:"pointer"}}>##designation_title##</td>
                      </tr>
                      <tr>
                        <td>Grade Title</td>
                        <td onClick={() => this.handleCopyClick("##grade_title##")} style={{cursor:"pointer"}}>##grade_title##</td>
                      </tr>
                      <tr>
                        <td>Location Title</td>
                        <td onClick={() => this.handleCopyClick("##location_title##")} style={{cursor:"pointer"}}>##location_title##</td>
                      </tr>
                      <tr>
                        <td>Employee Joining Date</td>
                        <td onClick={() => this.handleCopyClick("##employee_joining_date##")} style={{cursor:"pointer"}}>##employee_joining_date##</td>
                      </tr>

                    </tbody>
                  </table>
                </div>
              </div>
              <div className="row">
                <div className="col-4" style={{ marginBottom: "" }}>
                  <div className="card">
                    <div className="card-header">
                      <div></div>
                      <div
                        className="col-md-12"
                        style={{ marginBottom: "20px" }}
                      >
                        <label>Select Letter Head</label>
                        <div className="w-100">
                          <Select
                            options={this.state.company_letter_head}
                            onChange={this.handleSelectOption}
                            hint={`Select`}
                          />
                        </div>
                      </div>
                      <div
                        className="col-md-12"
                        style={{ marginBottom: "20px" }}
                      >
                        <TextBox
                          type="text"
                          id="company_letter_title"
                          name="company_letter_title"
                          value={this.state.company_letter_title}
                          label="Letter Title "
                          hint="Enter Letter Title"
                          change={this.handleInputChange}
                        />
                      </div>
                      <div className="col-md-12" style={{ marginBottom: "" }}>
                        <CKEditor
                          editor={ClassicEditor}
                          data={this.state.company_letter_content}
                          name={"company_letter_content"}
                          onChange={this.handleEditorChange}
                        />

                        <div className="d-flex justify-content-end">
                          <button
                            type="button"
                            className="btn btn-primary btn-label  mt-3 mx-2"
                            onClick={this.handlePreviewClick} // Add onClick handler for preview button
                          >
                            Preview
                            <i className="ri-eye-line label-icon align-middle fs-16" />
                          </button>

                          <button
                            type="submit"
                            onClick={this.handleSubmit}
                            className="btn btn-success btn-label waves-effect mt-3 mx-"
                          >
                            <i className="ri-checkbox-circle-line label-icon align-middle fs-16" />{" "}
                            Create
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Preview Tab */}
                <div className="col-8" style={{ marginBottom: "" }}>
                  <div className="card">
                    <div className="card-header">
                      <div
                        className="row mt-1 d-flex align-items-center"
                        style={{ marginTop: "-20px" }}
                      >
                        <div className="col-md-8">
                          <h4 className="card-title mb-0">Preview Tab</h4>
                        </div>
                      </div>
                    </div>
                    <div className="card-body">
                      {/* Use the company_letter_content only if previewClicked is true */}
                      {/* <div style={{ width:'105mm', height:'148mm',  backgroundImage: `url('${this.state.letterhead_url}')`}} > */}

                      <div className="bubble-editor"
                        style={{
                          position: "absolute", 
                          width: "210mm", height: "297mm",
                          // width: `${letter_markings[0] + letter_markings[1] - 210 }mm`,
                          // height: `${letter_markings[2] + letter_markings[3] - 297 }mm`,
                          marginTop: letter_markings[0] + "mm",
                          marginBottom: letter_markings[1] + "mm",
                          marginLeft: letter_markings[2] + "mm",
                          marginRight: letter_markings[3] + "mm",
                        }} dangerouslySetInnerHTML={{ __html: previewClicked ? this.state.company_letter_content : "", }} />
                      {this.state.letterhead_url ? (
                        <img
                          src={this.state.letterhead_url}
                          style={{ width: "210mm", height: "297mm" }}
                          alt="Letterhead"
                        />
                      ) : (
                        <div>
                          {/* Your alternative letter type content goes here */}
                          <h4 className="text-muted">Please Select Letter Head ✉...</h4>
                        </div>
                      )}

                      {/* </div> */}
                    </div>
                  </div>
                </div>
                {/* Preview Tab */}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default NewLetter;
