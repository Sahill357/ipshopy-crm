import React, { Component } from 'react'
import PageTitle from "../../Components/PageTitle";
import { TextBox, TextArea, SubmitBtn } from "../../Components/InputElements";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import withRouter from '../../Utils/withRouter';
import { NavLink } from 'react-router-dom';
class LeaveType extends Component {

    render() {

        return (
            <div className="main-content">
                <div className="page-content">
                    <div className="container-fluid">
                        <br />
                        <PageTitle title={`Leave Type`} primary={`Home`} />
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="card" >
                                    <div className="card-header align-items-center d-flex">
                                        <h4 className="card-title mb-0 flex-grow-1">Leave Type Master </h4>
                                        <div className="avatar-xs flex-shrink-0">
                                            <NavLink to={`/LeaveTypeList`} className="avatar-title bg-primary rounded fs-4">
                                                {/* <i className="bx bx-shopping-bag text-info" /> */}
                                                <i class="las la-list"></i>
                                            </NavLink>
                                        </div>

                                    </div>
                                    <div className="card-body">
                                        <form >
                                            <div className="row gy-4">
                                                <div className="col-xxl-2 col-md-6">
                                                    <TextBox type='text' id='program_code' name='program_code' label={
                                                        <span>
                                                            Leave Code{" "}
                                                            <span
                                                                style={{
                                                                    color: "blue",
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
                                                        </span>
                                                    } hint='Enter Leave Code' />
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <TextBox type='text' id='program_title' name='program_title' label={
                                                            <span>
                                                                Leave Name{" "}
                                                                <span
                                                                    style={{
                                                                        color: "blue",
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
                                                            </span>
                                                        } hint='Enter Leave Name' />
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <label
                                                        htmlFor="Gender_select"
                                                        className="form-label"
                                                    >{
                                                        <span>
                                                            Carry Forward{" "}
                                                            <span
                                                                style={{
                                                                    color: "blue",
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
                                                        </span>
                                                    }
                                                        
                                                    </label>
                                                    <select
                                                        className="form-select"
                                                        id="Gender_select"
                                                        name="Gender_select"

                                                    >
                                                        <option value="select">Select</option>
                                                        <option value="yes">Yes</option>
                                                        <option value="no">No</option>

                                                    </select>
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <TextBox type='number' id='program_short_title' name='program_short_title' label='Carry Forward Limit (Days)' hint='Enter Carry Forward Limit' />
                                                </div>

                                                <div className="col-xxl-2 col-md-6">
                                                    <label
                                                        htmlFor="Gender_select"
                                                        className="form-label"
                                                    >{
                                                        <span>
                                                           Gender{" "}
                                                            <span
                                                                style={{
                                                                    color: "blue",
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
                                                        </span>
                                                    }
                                                        
                                                    </label>
                                                    <select
                                                        className="form-select"
                                                        id="Gender_select"
                                                        name="Gender_select"

                                                    >
                                                        <option value="select">Select</option>
                                                        <option value="male">Male</option>
                                                        <option value="female">Female</option>
                                                        <option value="both">
                                                            Both
                                                        </option>
                                                    </select>
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <label
                                                        htmlFor="Gender_select"
                                                        className="form-label"
                                                    >{
                                                        <span>
                                                            Allotment Type{" "}
                                                            <span
                                                                style={{
                                                                    color: "blue",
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
                                                        </span>
                                                    }
                                                        
                                                    </label>
                                                    <select
                                                        className="form-select"
                                                        id="Gender_select"
                                                        name="Gender_select"

                                                    >
                                                        <option value="select">Select</option>
                                                        <option value="yearly">Yearly</option>
                                                        <option value="mouthly">Mouthly</option>
                                                    </select>
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <TextBox type='number' id='program_fees' name='program_fees' label='Allotment Limit' hint='Enter Allotment Limit' />
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <label
                                                        htmlFor="Gender_select"
                                                        className="form-label"
                                                    >{
                                                        <span>
                                                            Unit{" "}
                                                            <span
                                                                style={{
                                                                    color: "blue",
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
                                                        </span>
                                                    }
                                                        
                                                    </label>
                                                    <select
                                                        className="form-select"
                                                        id="Gender_select"
                                                        name="Gender_select"

                                                    >
                                                        <option value="select">Select</option>
                                                        <option value="half_day">Half Day</option>
                                                        <option value="full_day">Full Day</option>
                                                    </select>
                                                </div>

                                                <div className="col-xxl-2 col-md-6" >
                                                    <TextBox
                                                        type="Date"
                                                        id="From_date"
                                                        name="From_date"
                                                        label={
                                                            <span>
                                                                Effective From{" "}
                                                                <span
                                                                    style={{
                                                                        color: "blue",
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
                                                            </span>
                                                        }
                                                        hint=""

                                                    />
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <label
                                                        htmlFor="Gender_select"
                                                        className="form-label"
                                                    >
                                                        Earned Leave
                                                    </label>
                                                    <select
                                                        className="form-select"
                                                        id="Gender_select"
                                                        name="Gender_select"

                                                    >
                                                        <option value="select">Select</option>
                                                        <option value="yes">Yes</option>
                                                        <option value="no">No</option>
                                                    </select>
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <TextBox type='number' id='program_fees' name='program_fees' label='Min Encashment' hint='Enter Min Encashment' />
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <TextBox type='number' id='program_fees' name='program_fees' label='Mix Encashment' hint='Enter Mix Encashment' />
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <label
                                                        htmlFor="Gender_select"
                                                        className="form-label"
                                                    >{
                                                        <span>
                                                       Leave Availability Base{" "}
                                                            <span
                                                                style={{
                                                                    color: "blue",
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
                                                        </span>
                                                    }

                                                    </label>
                                                    <select
                                                        className="form-select"
                                                        id="Gender_select"
                                                        name="Gender_select"

                                                    >
                                                        <option value="select">Select</option>
                                                        <option value="joining_date">Joining Date</option>
                                                    </select>
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <label
                                                        htmlFor="Gender_select"
                                                        className="form-label"
                                                    >{
                                                        <span>
                                                              Leave Applicable From{" "}
                                                            <span
                                                                style={{
                                                                    color: "blue",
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
                                                        </span>
                                                    }
                                                      
                                                    </label>
                                                    <select
                                                        className="form-select"
                                                        id="Gender_select"
                                                        name="Gender_select"

                                                    >
                                                        <option value="select">Select</option>
                                                        <option value="6_mounth">6 Mounth</option>
                                                        <option value="12_mounth">12 Mounth</option>
                                                    </select>
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <TextBox type='number' id='program_fees' name='program_fees' label='Min Avail Leave Per Instance' hint='Enter Days' />
                                                </div> <div className="col-xxl-2 col-md-6">
                                                    <TextBox type='number' id='program_fees' name='program_fees' label='Max Avail Leave Per Instance' hint='Enter Days' />
                                                </div> <div className="col-xxl-2 col-md-6">
                                                    <TextBox type='number' id='program_fees' name='program_fees' label='Min Gap Between 2 Instance' hint='Enter Days' />
                                                </div> <div className="col-xxl-2 col-md-6">
                                                    <TextBox type='number' id='program_fees' name='program_fees' label='Max Instance Allow Per Year' hint='Enter Days' />
                                                </div>

                                                {/* <div className="row mt-5 ">
                                                    <div className='col-md-6'>
                                                        <div cassName="row">
                                                            <div className='col-md-4'>
                                                                <label>Min Avail Leave Per Instance:</label>
                                                            </div>
                                                            <div className='col-xxl-2  col-md-2'>
                                                                <TextBox type='number' hint='Enter Days'/>
                                                            </div>
                                                            <div className='col-md-4'>
                                                                <span>Days</span>
                                                            </div>

                                                        </div>
                                                    </div>
                                                    <div className='col-md-6'>
                                                        <div className="row">
                                                            <div className='col-md-4'>
                                                                <label>Max Avail Leave Per Instance:</label>
                                                            </div>
                                                            <div className='col-xxl-2 col-md-2'>
                                                                <TextBox type='number' hint='Enter Days'/>
                                                            </div>
                                                            <div className='col-md-4'>
                                                                <span>Days</span>
                                                            </div>

                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="row mt-5">
                                                    <div className='col-md-6'>
                                                        <div className="row">
                                                            <div className='col-md-4'>
                                                                <label>Min Gap Between 2 Instance:</label>
                                                            </div>
                                                            <div className='col-xxl-2 col-md-2'>
                                                                <TextBox type='number' hint='Enter Days'/>
                                                            </div>
                                                            <div className='col-md-4'>
                                                                <span>Days</span>
                                                            </div>

                                                        </div>
                                                    </div>
                                                    <div className='col-md-6'>
                                                        <div className="row">
                                                            <div className='col-md-4'>
                                                                <label>Max Instance Allow Per Year </label>
                                                            </div>
                                                            <div className='col-xxl-2 col-md-2'>
                                                                <TextBox type='number' hint='Enter Days'/>
                                                            </div>
                                                            <div className='col-md-4'>
                                                                <span>Days</span>
                                                            </div>

                                                        </div>
                                                    </div>
                                                </div> */}

                                            </div>
                                            <div className='row'>
                                                <div className="col-md-3 mt-4" >

                                                    <div className="card profile-project-card shadow-none profile-project-primary p-2">
                                                        <div className="card-header">

                                                            <h6 className="fs-15 mb-0">Is Sandwich</h6>
                                                        </div>
                                                        <div className='card-body'>
                                                            <p className="card-text text-muted mb-0">
                                                                A business consulting agency is involved in the planning,
                                                                implementation, and education of businesses. Miss told ham dull knew see
                                                                she spot near can. Spirit her entire her called.
                                                            </p>
                                                        </div>
                                                        <div className="card-footer">
                                                            <input
                                                                className="form-check-input"
                                                                type="checkbox"
                                                                id="checkAll"


                                                            />
                                                        </div>

                                                    </div>
                                                </div>
                                                <div className="col-md-3 mt-4" >

                                                    <div className="card profile-project-card shadow-none profile-project-primary p-2">
                                                        <div className="card-header">

                                                            <h6 className="fs-15 mb-0">Auto Credit</h6>
                                                        </div>
                                                        <div className='card-body'>
                                                            <p className="card-text text-muted mb-0">
                                                                A business consulting agency is involved in the planning,
                                                                implementation, and education of businesses. Miss told ham dull knew see
                                                                she spot near can. Spirit her entire her called.
                                                            </p>
                                                        </div>
                                                        <div className="card-footer">
                                                            <input
                                                                className="form-check-input"
                                                                type="checkbox"
                                                                id="checkAll"


                                                            />
                                                        </div>

                                                    </div>
                                                </div>
                                                <div className="col-md-3 mt-4" >

                                                    <div className="card profile-project-card shadow-none profile-project-primary p-2">
                                                        <div className="card-header">

                                                            <h6 className="fs-15 mb-0">Advance Leave</h6>
                                                        </div>
                                                        <div className='card-body'>
                                                            <p className="card-text text-muted mb-0">
                                                                A business consulting agency is involved in the planning,
                                                                implementation, and education of businesses. Miss told ham dull knew see
                                                                she spot near can. Spirit her entire her called.
                                                            </p>
                                                        </div>
                                                        <div className="card-footer">
                                                            <input
                                                                className="form-check-input"
                                                                type="checkbox"
                                                                id="checkAll"


                                                            />
                                                        </div>

                                                    </div>
                                                </div>
                                                <div className="col-md-3 mt-4" >

                                                    <div className="card profile-project-card shadow-none profile-project-primary p-2">
                                                        <div className="card-header">

                                                            <h6 className="fs-15 mb-0">Past Date Leave</h6>
                                                        </div>
                                                        <div className='card-body'>
                                                            <p className="card-text text-muted mb-0">
                                                                A business consulting agency is involved in the planning,
                                                                implementation, and education of businesses. Miss told ham dull knew see
                                                                she spot near can. Spirit her entire her called.
                                                            </p>
                                                        </div>
                                                        <div className="card-footer">
                                                            <input
                                                                className="form-check-input"
                                                                type="checkbox"
                                                                id="checkAll"


                                                            />
                                                        </div>

                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-md-1" style={{ float: 'right' }}>
                                                {
                                                    this.props.params.master_program_id ? <SubmitBtn icon={`ri-save-line`} text={`Update`} type={`primary`} status={this.state.status} /> : <SubmitBtn text={`Save`} type={`primary`} icon={`ri-save-line`} />

                                                }

                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        )
    };
}
export default withRouter(LeaveType);