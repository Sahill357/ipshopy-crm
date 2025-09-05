import React, { Component } from "react";
import PageTitle from "../../Components/PageTitle";
import axios from "axios";
import Swal from "sweetalert2";
import { NavLink } from "react-router-dom";
import withRouter from "../../Utils/withRouter";
import { ConfigContext } from "../../Context/ConfigContext";

class LeaveTypeList extends Component {
    static contextType = ConfigContext;
    constructor(props) {
        super(props);
        this.state = {
            employee_id: 0,
            location_title: "",
            location_description: "",
            rows: [],
            next: false,
            prev: false,
            page: 1,
            limit: 10,
            total_records: 0,
            total_pages: 0,
            loadingList: false,
            postLoading: false,


        };
    }
    componentDidMount() {
        this.setState({ loadingList: true }, (prevState) => {
            this.GetList();
        });
    }

    GetList = () => {
        const { apiURL, apiHeaderJSON } = this.context;
        const headers = apiHeaderJSON;
        axios
            .get(`${apiURL}Employees/GetEmployees`, {
                params: { limit: this.state.limit, page: this.state.page },
                headers,
            })
            .then((response) => {
                var data = response.data;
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
                    employee_id: id,
                };
                axios
                    .post(`${apiURL}Employees/DeleteEmployee`, formData, { headers })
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

    handlePrev = (ev) => {
        if (this.state.prev === true) {
            this.setState(
                (prevState) => {
                    return { page: prevState.page - 1 };
                },
                () => {
                    this.GetList(); // This will log the updated state value
                }
            );
        }
    };
    handleNext = () => {
        if (this.state.next === true) {
            this.setState(
                (prevState) => {
                    return { page: prevState.page + 1 };
                },
                () => {
                    this.GetList(); // This will log the updated state value
                }
            );
        }
    };
    handleChange = (e) => {
        this.setState(
            (prevState) => {
                return { page: parseInt(e.target.value, 10) };
            },
            () => {
                this.GetList(); // This will log the updated state value
            }
        );
    };
    render() {
        return (
            <div className="main-content">
                <div className="page-content">
                    <div className="container-fluid">
                        <br />
                        <PageTitle title={`Master Leave Type List`} primary={`Home`} />
                        <div className="row">
                            <div className="col-md-12">
                                <div className="card">
                                    <div className="card-header align-items-center d-flex">
                                        <h4 className="card-title mb-0 flex-grow-1">Master Leave Type List</h4>
                                        {/* <div className='col-md-4 mr-2'>
                                            <div className="input-group">
                                                <input type="text" className="form-control" aria-label="Recipient's username" aria-describedby="button-addon2" />
                                                <button className="btn btn-outline-primary" type="button" id="button-addon2"><i className="ri-search-line"></i></button>
                                            </div>
                                        </div>
                                        <div style={{width: '10px'}}></div> */}
                                        <div className="avatar-xs  flex-shrink-0">
                                            <NavLink to={`/LeaveType`} className="avatar-title bg-primary rounded fs-4">
                                                {/* <i className="bx bx-shopping-bag text-info" /> */}
                                                <i className="ri-add-box-line"></i>
                                            </NavLink>
                                        </div>
                                    </div>

                                    <div className="card-body">
                                        <table className={`table table-bordered table-stripped`}>
                                            <thead className="table-light">
                                                <tr>
                                                    <th>Employee Code</th>
                                                    <th>Employee Name</th>
                                                    <th>Employee Mobile Number</th>
                                                    <th>Employee Email Address</th>
                                                    <th>Employee Address</th>

                                                    <th className="text-center">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {this.state.rows.map((row) => {
                                                    return (
                                                        <tr key={row.employee_id}>
                                                            <td>{row.employee_code}</td>
                                                            <td>
                                                                <NavLink to={`/Profile/${row.employee_id}`}>
                                                                    {row.employee_name}
                                                                </NavLink>
                                                            </td>
                                                            <td>{row.employee_mobile_number}</td>
                                                            <td>{row.employee_email_address}</td>
                                                            <td>{row.employee_address}</td>
                                                            <td className="d-flex justify-content-around">
                                                                <NavLink to={`/GuestEmployee/${row.employee_id}`}>
                                                                    <button
                                                                        type="button"
                                                                        className="btn-icon btn btn-sm btn-outline-primary"
                                                                    >
                                                                        {" "}
                                                                        <i className="ri-edit-box-line"></i>{" "}
                                                                    </button>{" "}
                                                                </NavLink>
                                                                <button
                                                                    onClick={() =>
                                                                        this.handleDelete(row.employee_id)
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
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}
export default withRouter(LeaveTypeList);
