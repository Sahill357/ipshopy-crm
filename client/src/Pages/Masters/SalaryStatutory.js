import React, { Component } from 'react';
import PageTitle from "../../Components/PageTitle";
import { TextBox, TextArea, SubmitBtn } from "../../Components/InputElements";
// import { CKEditor } from '@ckeditor/ckeditor5-react';
// import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import axios from 'axios';
// import { TableRows, NoRecords } from '../../Components/Shimmer';
import Swal from 'sweetalert2';
import withRouter from '../../Utils/withRouter';
import { ConfigContext } from '../../Context/ConfigContext'
import Select from 'react-select'

class SalrayStatutory extends Component {
    static contextType = ConfigContext;
    constructor(props) {
        super(props);
        this.state = {
            company_salary_statutory_id: 0,
            company_salary_statutory_title: '',
            company_salary_statutory_description: '',
            company_salary_statutory_employee_contribution: '',
            company_salary_statutory_employer_contribution: '',
            company_salary_statutory_calculate_upto: '',
            rows: [],
            next: false,
            prev: false,
            page: 1,
            limit: 10,
            total_records: 0,
            total_pages: 0,
            loadingList: false,
            postLoading: false,
            salary_heads_rows: [],
            company_salary_statutory_ids: ''
        };
    }
    componentDidMount() {
        this.setState({ loadingList: true }, (prevState) => {
            this.GetList();
            this.GetSalaryHeadsList();
        })
    }
    handleInputChange = (e) => {
        this.setState({
            [e.target.name]: e.target.value,
        });
    };
    handleSelect = (e) => {

        var ids = [];
        for (var i = 0; i < e.length; i++) {
            ids.push(e[i].value);
        }
        this.setState({ company_salary_statutory_ids: ids.join(',') });
    }
    GetInfo = () => {
        const { apiURL, apiHeaderJSON } = this.context;
        const headers = apiHeaderJSON;
        axios.get(`${apiURL}Masters/GetSalaryStatutoryInfo?company_salary_statutory_id=${this.state.company_salary_statutory_id}`, { headers }).then((response) => {
            const { data, success } = response.data;
            if (success === true) {
                this.setState(
                    {
                        company_salary_statutory_title: data[0].company_salary_statutory_title,
                        company_salary_statutory_description: data[0].company_salary_statutory_description,
                        company_salary_statutory_employee_contribution: data[0].company_salary_statutory_employee_contribution,
                        company_salary_statutory_employer_contribution: data[0].company_salary_statutory_employer_contribution,
                        company_salary_statutory_calculate_upto: data[0].company_salary_statutory_calculate_upto

                    }
                )
            }
        });
    }
    GetList = () => {
        const { apiURL, apiHeaderJSON } = this.context;
        const headers = apiHeaderJSON;
        axios.get(`${apiURL}Masters/GetSalaryStatutorys`, { params: { limit: this.state.limit, page: this.state.page }, headers }).then((response) => {

            var data = response.data;
            if (response.data.success === true) {
                this.setState({
                    rows: data.data,
                    next: data.next,
                    prev: data.prev,
                    page: data.page,
                    total_records: data.total_records,
                    total_pages: data.total_pages,
                    loadingList: false
                });
            } else {
                this.setState({ loadingList: false });
            }
        });
    }

    GetSalaryHeadsList = () => {
        const { apiURL, apiHeaderJSON } = this.context;
        const headers = apiHeaderJSON;
        axios.get(`${apiURL}Masters/GetSalaryHeads`, { params: { limit: 1000, page: this.state.page }, headers })
            .then((response) => {
                var data = response.data;
                if (response.data.success === true) {
                    this.setState((prevState) => ({
                        salary_heads_rows: data.data.map((row) => ({
                            value: row.company_salary_head_id,
                            label: row.company_salary_head
                        }))
                    }));
                }
            });
    }


    handleSubmit = (e) => {
        e.preventDefault();
        const { apiURL, apiHeaderJSON } = this.context;
        const headers = apiHeaderJSON;
        var formData = {

            company_salary_statutory_title: this.state.company_salary_statutory_title,
            company_salary_statutory_description: this.state.company_salary_statutory_description,
            company_salary_statutory_employee_contribution: this.state.company_salary_statutory_employee_contribution,
            company_salary_statutory_employer_contribution: this.state.company_salary_statutory_employer_contribution,
            company_salary_statutory_calculate_upto: this.state.company_salary_statutory_calculate_upto,
            company_salary_statutory_ids: this.state.company_salary_statutory_ids


        }
        if (this.state.company_salary_statutory_id !== 0) {
            formData.company_salary_statutory_id = this.state.company_salary_statutory_id;
        }

        axios
            .post(`${apiURL}Masters/CreateSalaryStatutory`, formData, { headers })
            .then((response) => {

                const { success } = response.data;
                if (success === true && this.state.company_salary_statutory_id === 0) {
                    this.setState({
                        company_salary_statutory_title: '',
                        company_salary_statutory_description: '',
                        company_salary_statutory_employee_contribution: '',
                        company_salary_statutory_employer_contribution: '',
                        company_salary_statutory_calculate_upto: '',
                    })
                    this.resetForm();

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
    resetForm = () => {
        this.setState({
            company_salary_statutory_id: 0,
            company_salary_statutory_title: '',
            company_salary_statutory_description: '',
            company_salary_statutory_employee_contribution: '',
            company_salary_statutory_employer_contribution: '',
            company_salary_statutory_calculate_upto: '',
            salary_heads_rows: null,
        })

    }

    handleDelete = (id) => {
        const { apiURL, apiHeaderJSON } = this.context;
        const headers = apiHeaderJSON;
        Swal.fire(
            {
                title: 'Are you sure?',
                text: "You won't be able to revert this!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, delete it!'
            }
        ).then((result) => {
            if (result.isConfirmed) {
                this.setState({ status: true });
                const formData = {
                    company_salary_statutory_id: id
                };
                axios
                    .post(`${apiURL}Masters/DeleteSalaryStatutory`, formData, { headers })
                    .then((response) => {

                        Swal.fire({
                            title: `<strong>${response.data.success === true ? 'Success' : 'Failed'}</strong>`,
                            text: response.data.message,
                            icon: response.data.success === true ? 'success' : 'error',
                            timer: 1000,
                            timerProgressBar: true,
                            showConfirmButton: false,
                        })
                        this.setState({ status: false });
                        if (response.data.success === true) {
                            this.setState({ loadingList: true }, (prevState) => {
                                this.GetList();
                            })
                        }
                    })
                    .catch((error) => {
                        // Handle any errors that occur during the request
                        Swal.fire({
                            title: <strong>Error</strong>,
                            html: error,
                            icon: 'error'
                        })
                    });
            }
        });
    }

    handlePrev = (ev) => {

        if (this.state.prev === true) {
            this.setState((prevState) => {
                return { page: prevState.page - 1 };
            }, () => {
                this.GetList(); // This will log the updated state value
            });
        }
    }
    handleNext = () => {

        if (this.state.next === true) {
            this.setState((prevState) => {
                return { page: prevState.page + 1 };
            }, () => {
                this.GetList(); // This will log the updated state value
            });
        }
    }
    handleChange = (e) => {
        this.setState((prevState) => {
            return { page: parseInt(e.target.value, 10) };
        }, () => {
            this.GetList(); // This will log the updated state value
        });
    }
    render() {
        return (
            <div className="main-content">
                <div className="page-content">
                    <div className="container-fluid">
                        <br />
                        <PageTitle title={`Salray Statutory`} primary={`Home`} />
                        <div className="row">
                            <div className="col-md-5">
                                <div className="card">
                                    <div className="card-header align-items-center d-flex">
                                        <h4 className="card-title mb-0 flex-grow-1">Salray Statutory</h4>
                                    </div>
                                    <div className="card-body">
                                        <div className="row gy-4">
                                            <div className="col-md-12">
                                                <form onSubmit={this.handleSubmit} className="row">
                                                    <div className="col-md-12">
                                                        <TextBox type='text' id='company_salary_statutory_title' name='company_salary_statutory_title' value={this.state.company_salary_statutory_title} label='Salary Statutory Title' hint='Enter Salary Statutory Title' change={this.handleInputChange} />
                                                    </div>
                                                    <div className="col-md-12 mt-3">
                                                        <TextArea type='text' id='company_salary_statutory_description' name='company_salary_statutory_description' value={this.state.company_salary_statutory_description} label='Salary Statutory Description' hint='Enter Salary Statutory Description' change={this.handleInputChange} />
                                                    </div>
                                                    <div className="col-md-4 mt-3">
                                                        <TextBox type='number' id='company_salary_statutory_employee_contribution' name='company_salary_statutory_employee_contribution' value={this.state.company_salary_statutory_employee_contribution} label='Employee Contribution' hint='Enter Employee Contribution' change={this.handleInputChange} />
                                                    </div>
                                                    <div className="col-md-4 mt-3">
                                                        <TextBox type='number' id='company_salary_statutory_employer_contribution' name='company_salary_statutory_employer_contribution' value={this.state.company_salary_statutory_employer_contribution} label='Employer Contribution' hint='Enter Employer Contribution' change={this.handleInputChange} />
                                                    </div>
                                                    <div className="col-md-4 mt-3">
                                                        <TextBox type='number' id='company_salary_statutory_calculate_upto' name='company_salary_statutory_calculate_upto' value={this.state.company_salary_statutory_calculate_upto} label='Calculate Upto' hint='Enter Calculate Upto' change={this.handleInputChange} />
                                                    </div>
                                                    <div className="col-md-12 mt-3">
                                                        <label>Select Statutory</label>
                                                        <Select onChange={this.handleSelect} hint={`Select Statutory`} isMulti options={this.state.salary_heads_rows} />
                                                    </div>

                                                    <div className="col-md-12" style={{ marginTop: "30px" }}>
                                                        {
                                                            this.state.company_salary_statutory_id !== 0 ? <SubmitBtn icon={`ri-save-line`} text={`Update`} type={`primary`} status={this.state.status} /> : <SubmitBtn text={`Save`} type={`primary`} icon={`ri-save-line`} />

                                                        }

                                                        {
                                                            this.state.company_salary_statutory_id !== 0 ? <button style={{ float: 'right' }} type="button" className={`btn btn-light right btn-label`} onClick={() => this.resetForm()} ><i className={` ri-arrow-right-line label-icon align-middle fs-16 ms-2`}  />{" "}New</button> : <div></div>

                                                        }
                                                    </div>
                                                </form>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-7">
                                <div className='card'>
                                    <div className="col-md-12">
                                        <table className={`table table-bordered table-stripped`}>
                                            <thead className='table-light'>
                                                <tr>
                                                    <th width={150}>Salary Statutory Title</th>
                                                    <th>Salary Statutory Description</th>
                                                    <th>Employee Contribution</th>
                                                    <th>Employer Contribution</th>
                                                    <th>Calculate Upto</th>
                                                    <th className='text-center' width={120}>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    this.state.rows.map((row) => {
                                                        return <tr key={row.company_salary_statutory_id}>
                                                            <td>{row.company_salary_statutory_title}</td>
                                                            <td>{row.company_salary_statutory_description}</td>
                                                            <td>{row.company_salary_statutory_employee_contribution}</td>
                                                            <td>{row.company_salary_statutory_employer_contribution}</td>
                                                            <td>{row.company_salary_statutory_calculate_upto}</td>


                                                            <td className='d-flex justify-content-around'>
                                                                <button type='button' onClick={() => this.setState({ company_salary_statutory_id: row.company_salary_statutory_id }, (prevState) => this.GetInfo())} className="btn-icon btn btn-sm btn-outline-primary"> <i className="ri-edit-box-line"></i> </button>
                                                                <button onClick={() => this.handleDelete(row.company_salary_statutory_id)} className="btn-icon btn btn-sm btn-outline-danger"> <i className="ri-delete-bin-line"></i> </button>
                                                            </td>
                                                        </tr>
                                                    })
                                                }

                                            </tbody>
                                            <tfoot className='table-light'>
                                                <tr>
                                                    <th colSpan={6} >
                                                        <div className="d-flex justify-content-between" >
                                                            <button disabled={this.state.prev === false && this.state.loadingList === false ? true : false} type="button" onClick={() => this.handlePrev()} className={`btn btn-warning btn-label waves-effect waves-light`}><i className="ri-arrow-left-line label-icon align-middle fs-16 me-2" /> Previous</button>
                                                            <div className='col-md-4' style={{ display: 'flex', alignItems: 'center' }}>
                                                                {
                                                                    <small>Total Records: {this.state.total_records} | Total Pages: {this.state.total_pages} | Current Page: {this.state.page}</small>
                                                                }
                                                            </div>
                                                            <div className='col-md-2'>
                                                                <select className="form-select" onChange={(e) => this.handleChange(e)}>
                                                                    {Array.from({ length: this.state.total_pages }, (_, i) => (
                                                                        <option selected={this.state.page === i + 1} key={i} value={i + 1}>Page {i + 1}</option>
                                                                    ))}
                                                                </select>
                                                            </div>
                                                            <button disabled={this.state.next === false && this.state.loadingList === false ? true : false} type="button" onClick={() => this.handleNext()} className={`btn btn-primary btn-label waves-effect right waves-light`}><i className="ri-arrow-right-line label-icon align-middle fs-16 ms-2" /> Next</button>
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
        )
    };
}
export default withRouter(SalrayStatutory);



