import React, { Component } from "react";
import withRouter from "../../Utils/withRouter";
import { NavLink } from "react-router-dom";
import PersonalDetails from "./PersonalDetails";
import LevelsDetails from "./LevelsDetails";
import FamilyDetails from "./FamilyDetails";
import EducationalDetails from "./EducationalDetails";
import WorkExperience from "./WorkExperience";
import BankDetails from "./BankDetails";
import IdDetails from "./IdDetails";
import StatutoryDetails from "./StatutoryDetails";
import SalaryDetails from "./SalaryDetails";
import Documents from "../EmployeeProfileDetails/Documents";
class UpdateCandidate extends Component {
  render() {
    return (
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row">
              <div className="col-xl-12">
                <div className="card">
                  <div className="card-header">
                    <h4 className="card-title mb-0">Update Candidate</h4>
                  </div>
                  {/* end card header */}
                  <div className="card-body form-steps">
                    <div className="vertical-navs-step">
                      <div className="row gy-5">
                        <div className="col-lg-3">
                          <div
                            className="nav flex-column custom-nav nav-pills"
                            role="tablist"
                            aria-orientation="vertical"
                          >
                            <NavLink
                              to="/Employee/PersonalDetails"
                              className="nav-link active d-flex justify-content-start align-items-center"
                              id="v-pills-bill-info-tab"
                              data-bs-toggle="pill"
                              data-bs-target="#v-pills-bill-info"
                              type="button"
                              role="tab"
                              aria-controls="v-pills-bill-info"
                              aria-selected="true"
                            >
                              <i
                                className="ri-edit-box-line text-primary fs-20 mr-3"
                                style={{ fontSize: "24px" }}
                              />{" "}
                              <span
                                className="text-left"
                                style={{
                                  textAlign: "left",
                                  marginLeft: "10px",
                                  display: "flex",
                                  alignItems: "center",
                                }}
                              >
                                Personal Details
                              </span>
                            </NavLink>

                            <NavLink to="/LevelDetails"
                              className="nav-link d-flex justify-content-start align-items-center"
                              id="v-pills-leveldetails-address-tab"
                              data-bs-toggle="pill"
                              data-bs-target="#v-pills-leveldetails-address"
                              type="button"
                              role="tab"
                              aria-controls="v-pills-leveldetails-address"
                              aria-selected="false"
                            >
                                <i
                                className="ri-edit-box-line text-primary fs-20 mr-3"
                                style={{ fontSize: "24px" }}
                              />{" "}
                              <span
                                className="text-left"
                                style={{ textAlign: "left", marginLeft: "10px" }}
                              >
                                Level Details
                              </span>
                            </NavLink>

                            <NavLink
                              to="/Employee/FamilyDetails"
                              className="nav-link d-flex justify-content-start align-items-center"
                              id="v-pills-payment-tab"
                              data-bs-toggle="pill"
                              data-bs-target="#v-pills-payment"
                              type="button"
                              role="tab"
                              aria-controls="v-pills-payment"
                              aria-selected="false"
                            >
                                <i
                                className="ri-edit-box-line text-primary fs-20 mr-3"
                                style={{ fontSize: "24px" }}
                              />{" "}
                              <span
                                className="text-left"
                                style={{ textAlign: "left", marginLeft: "10px" }}
                              >
                                Family Details
                              </span>
                            </NavLink>

                            <NavLink to= "/Employee/EducationalDetails"
                              className="nav-link d-flex justify-content-start align-items-center"
                              id="v-pills-educationalDetails-tab"
                              data-bs-toggle="pill"
                              data-bs-target="#v-pills-educationalDetails"
                              type="button"
                              role="tab"
                              aria-controls="v-pills-educationalDetails"
                              aria-selected="false"
                            >
                                <i
                                className="ri-edit-box-line text-primary fs-20 mr-3"
                                style={{ fontSize: "24px" }}
                              />{" "}
                              <span
                                className="text-left"
                                style={{ textAlign: "left", marginLeft: "10px" }}
                              >
                                Educational Details
                              </span>
                            </NavLink>
                            <NavLink to="/Employee/WorkExperience"
                              className="nav-link d-flex justify-content-start align-items-center"
                              id="v-pills-finish-tab"
                              data-bs-toggle="pill"
                              data-bs-target="#v-pills-finish"
                              type="button"
                              role="tab"
                              aria-controls="v-pills-finish"
                              aria-selected="false"
                            >
                                <i
                                className="ri-edit-box-line text-primary fs-20 mr-3"
                                style={{ fontSize: "24px" }}
                              />{" "}
                              <span
                                className="text-left"
                                style={{ textAlign: "left", marginLeft: "10px" }}
                              >
                                Work Experience
                              </span>
                            </NavLink>
                            <NavLink to="/BankDetails"
                              className="nav-link d-flex justify-content-start align-items-center"
                              id="v-pills-bankDetails-tab"
                              data-bs-toggle="pill"
                              data-bs-target="#v-pills-bankDetails"
                              type="button"
                              role="tab"
                              aria-controls="v-pills-bankDetails"
                              aria-selected="false"
                            >
                                <i
                                className="ri-edit-box-line text-primary fs-20 mr-3"
                                style={{ fontSize: "24px" }}
                              />{" "}
                              <span
                                className="text-left"
                                style={{ textAlign: "left", marginLeft: "10px" }}
                              >
                                Bank Details
                              </span>
                            </NavLink>
                            <NavLink to="/IdDetails"
                              className="nav-link d-flex justify-content-start align-items-center"
                              id="v-pills-iddetails-tab"
                              data-bs-toggle="pill"
                              data-bs-target="#v-pills-iddetails"
                              type="button"
                              role="tab"
                              aria-controls="v-pills-iddetails"
                              aria-selected="false"
                            >
                                <i
                                className="ri-edit-box-line text-primary fs-20 mr-3"
                                style={{ fontSize: "24px" }}
                              />{" "}
                              <span
                                className="text-left"
                                style={{ textAlign: "left", marginLeft: "10px" }}
                              >
                                Documents  Details
                              </span>
                            </NavLink>
                            {/* <NavLink to="/StatutoryDetails"
                              className="nav-link d-flex justify-start-center align-items-center"
                              id="v-pills-statutorydetails-tab"
                              data-bs-toggle="pill"
                              data-bs-target="#v-pills-statutorydetails"
                              type="button"
                              role="tab"
                              aria-controls="v-pills-statutorydetails"
                              aria-selected="false"
                            >
                                <i
                                className="ri-edit-box-line text-primary fs-20 mr-3"
                                style={{ fontSize: "24px" }}
                              />{" "}
                              <span
                                className="text-left"
                                style={{ textAlign: "left", marginLeft: "10px" }}
                              >
                                Statutory Details
                              </span>
                            </NavLink>
                            <NavLink to="/SalaryDetails"
                              className="nav-link d-flex justify-content-start align-items-center"
                              id="v-pills-salarydetails-tab"
                              data-bs-toggle="pill"
                              data-bs-target="#v-pills-salarydetails"
                              type="button"
                              role="tab"
                              aria-controls="v-pills-salarydetails"
                              aria-selected="false"
                            >
                                <i
                                className="ri-edit-box-line text-primary fs-20 mr-3"
                                style={{ fontSize: "24px" }}
                              />{" "}
                              <span
                                className="text-left"
                                style={{ textAlign: "left", marginLeft: "10px" }}
                              >
                                Salary Details
                              </span>
                            </NavLink> */}
                          </div>
                          {/* end nav */}
                        </div>{" "}
                        {/* end col*/}
                        <div className="col-lg-9">
                          <div className="px-lg-4">
                            <div className="tab-content">
                              <div
                                className="tab-pane fade show active"
                                id="v-pills-bill-info"
                                role="tabpanel"
                                aria-labelledby="v-pills-bill-info-tab"
                              >
                                <PersonalDetails />
                              </div>
                              {/* end tab pane */}
                              <div
                                className="tab-pane fade"
                                id="v-pills-leveldetails-address"
                                role="tabpanel"
                                aria-labelledby="v-pills-leveldetails-address-tab"
                              >
                                <LevelsDetails />
                              </div>
                              {/* end tab pane */}
                              <div
                                className="tab-pane fade"
                                id="v-pills-payment"
                                role="tabpanel"
                                aria-labelledby="v-pills-payment-tab"
                              >
                                <FamilyDetails />
                              </div>
                              {/* end tab pane */}

                              <div
                                className="tab-pane fade"
                                id="v-pills-finish"
                                role="tabpanel"
                                aria-labelledby="v-pills-finish-tab"
                              >
                              <WorkExperience />
                              </div>

                              <div
                                className="tab-pane fade"
                                id="v-pills-educationalDetails"
                                role="tabpanel"
                                aria-labelledby="v-pills-educationalDetails-tab"
                                >
                                <EducationalDetails />
                              </div>

                              <div
                                className="tab-pane fade"
                                id="v-pills-bankDetails"
                                role="tabpanel"
                                aria-labelledby="v-pills-bankDetails-tab"
                                >
                                <BankDetails />
                              </div>

                              <div
                                className="tab-pane fade"
                                id="v-pills-iddetails"
                                role="tabpanel"
                                aria-labelledby="v-pills-iddetails-tab"
                                >
                                {/* <IdDetails /> */}
                                <Documents />
                              </div>

                              <div
                                className="tab-pane fade"
                                id="v-pills-statutorydetails"
                                role="tabpanel"
                                aria-labelledby="v-pills-statutorydetails-tab"
                                >
                                <StatutoryDetails />
                              </div>
                              
                              <div
                                className="tab-pane fade"
                                id="v-pills-salarydetails"
                                role="tabpanel"
                                aria-labelledby="v-pills-salarydetails-tab"
                                >
                                <SalaryDetails />
                              </div>
                             
                              {/* end tab pane */}
                            </div>
                            {/* end tab content */}
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                    </div>
                  </div>
                </div>
                {/* end */}
              </div>
              {/* end col */}
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(UpdateCandidate);
