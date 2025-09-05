import React from "react";

function Profile() {
  return (
    <>
     <div>
   
  {/* Begin page */}
  <div id="layout-wrapper">
    
    {/* removeNotificationModal */}
    <div id="removeNotificationModal" className="modal fade zoomIn" tabIndex={-1} aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" id="NotificationModalbtn-close" />
          </div>
          <div className="modal-body">
            <div className="mt-2 text-center">
              <lord-icon src="https://cdn.lordicon.com/gsqxdxog.json" trigger="loop" colors="primary:#f7b84b,secondary:#f06548" style={{width: 100, height: 100}} />
              <div className="mt-4 pt-2 fs-15 mx-4 mx-sm-5">
                <h4>Are you sure ?</h4>
                <p className="text-muted mx-4 mb-0">Are you sure you want to remove this Notification ?</p>
              </div>
            </div>
            <div className="d-flex gap-2 justify-content-center mt-4 mb-2">
              <button type="button" className="btn w-sm btn-light" data-bs-dismiss="modal">Close</button>
              <button type="button" className="btn w-sm btn-danger" id="delete-notification">Yes, Delete It!</button>
            </div>
          </div>
        </div>{/* /.modal-content */}
      </div>{/* /.modal-dialog */}
    </div>{/* /.modal */}
    {/* ========== App Menu ========== */}
    <div className="app-menu navbar-menu">
      {/* LOGO */}
      <div className="navbar-brand-box">
        {/* Dark Logo*/}
        <a href="index.html" className="logo logo-dark">
          <span className="logo-sm">
            <img src="assets/images/logo-sm.png" alt height={22} />
          </span>
          <span className="logo-lg">
            <img src="assets/images/logo-dark.png" alt height={17} />
          </span>
        </a>
        {/* Light Logo*/}
        <a href="index.html" className="logo logo-light">
          <span className="logo-sm">
            <img src="assets/images/logo-sm.png" alt height={22} />
          </span>
          <span className="logo-lg">
            <img src="assets/images/logo-light.png" alt height={17} />
          </span>
        </a>
        <button type="button" className="btn btn-sm p-0 fs-20 header-item float-end btn-vertical-sm-hover" id="vertical-hover">
          <i className="ri-record-circle-line" />
        </button>
      </div>
      
      <div className="sidebar-background" />
    </div>
    {/* Left Sidebar End */}
    {/* Vertical Overlay*/}
    <div className="vertical-overlay" />
    {/* ============================================================== */}
    {/* Start right Content here */}
    {/* ============================================================== */}
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid">
          <div className="profile-foreground position-relative mx-n4 mt-n4">
            <div className="profile-wid-bg">
              <img src="assets/images/profile-bg.jpg" alt className="profile-wid-img" />
            </div>
          </div>
          <div className="pt-4 mb-4 mb-lg-3 pb-lg-4 profile-wrapper">
            <div className="row g-4">
              <div className="col-auto">
                <div className="avatar-lg">
                  <img src="assets/images/users/avatar-1.jpg" alt="user-img" className="img-thumbnail rounded-circle" />
                </div>
              </div>
              {/*end col*/}
              <div className="col">
                <div className="p-2">
                  <h3 className="text-white mb-1">Anna Adame</h3>
                  <p className="text-white text-opacity-75">Owner &amp; Founder</p>
                  <div className="hstack text-white-50 gap-1">
                    <div className="me-2"><i className="ri-map-pin-user-line me-1 text-white text-opacity-75 fs-16 align-middle" />California, United States</div>
                    <div>
                      <i className="ri-building-line me-1 text-white text-opacity-75 fs-16 align-middle" />Themesbrand
                    </div>
                  </div>
                </div>
              </div>
              {/*end col*/}
              <div className="col-12 col-lg-auto order-last order-lg-0">
                <div className="row text text-white-50 text-center">
                  <div className="col-lg-6 col-4">
                    <div className="p-2">
                      <h4 className="text-white mb-1">24.3K</h4>
                      <p className="fs-14 mb-0">Followers</p>
                    </div>
                  </div>
                  <div className="col-lg-6 col-4">
                    <div className="p-2">
                      <h4 className="text-white mb-1">1.3K</h4>
                      <p className="fs-14 mb-0">Following</p>
                    </div>
                  </div>
                </div>
              </div>
              {/*end col*/}
            </div>
            {/*end row*/}
          </div>
          <div className="row">
            <div className="col-lg-12">
              <div>
                <div className="d-flex profile-wrapper">
                  {/* Nav tabs */}
                  <ul className="nav nav-pills animation-nav profile-nav gap-2 gap-lg-3 flex-grow-1" role="tablist">
                    <li className="nav-item">
                      <a className="nav-link fs-14 active" data-bs-toggle="tab" href="#overview-tab" role="tab">
                        <i className="ri-airplay-fill d-inline-block d-md-none" /> <span className="d-none d-md-inline-block">Overview</span>
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link fs-14" data-bs-toggle="tab" href="#activities" role="tab">
                        <i className="ri-list-unordered d-inline-block d-md-none" /> <span className="d-none d-md-inline-block">Activities</span>
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link fs-14" data-bs-toggle="tab" href="#projects" role="tab">
                        <i className="ri-price-tag-line d-inline-block d-md-none" /> <span className="d-none d-md-inline-block">Projects</span>
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link fs-14" data-bs-toggle="tab" href="#documents" role="tab">
                        <i className="ri-folder-4-line d-inline-block d-md-none" /> <span className="d-none d-md-inline-block">Documents</span>
                      </a>
                    </li>
                  </ul>
                  <div className="flex-shrink-0">
                    <a href="/UpdateProfile" className="btn btn-secondary"><i className="ri-edit-box-line align-bottom" /> Edit Profile</a>
                  </div>
                </div>
                {/* Tab panes */}
                <div className="tab-content pt-4 text-muted">
                  <div className="tab-pane active" id="overview-tab" role="tabpanel">
                    <div className="row">
                      <div className="col-xxl-3">
                        <div className="card">
                          <div className="card-body">
                            <h5 className="card-title mb-5">Complete Your Profile</h5>
                            <div className="progress animated-progress custom-progress progress-label">
                              <div className="progress-bar bg-danger" role="progressbar" style={{width: '30%'}} aria-valuenow={30} aria-valuemin={0} aria-valuemax={100}>
                                <div className="label">30%</div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="card">
                          <div className="card-body">
                            <h5 className="card-title mb-3">Info</h5>
                            <div className="table-responsive">
                              <table className="table table-borderless mb-0">
                                <tbody>
                                  <tr>
                                    <th className="ps-0" scope="row">Full Name :</th>
                                    <td className="text-muted">Anna Adame</td>
                                  </tr>
                                  <tr>
                                    <th className="ps-0" scope="row">Mobile :</th>
                                    <td className="text-muted">+(1) 987 6543</td>
                                  </tr>
                                  <tr>
                                    <th className="ps-0" scope="row">E-mail :</th>
                                    <td className="text-muted">daveadame@velzon.com</td>
                                  </tr>
                                  <tr>
                                    <th className="ps-0" scope="row">Location :</th>
                                    <td className="text-muted">California, United States
                                    </td>
                                  </tr>
                                  <tr>
                                    <th className="ps-0" scope="row">Joining Date</th>
                                    <td className="text-muted">24 Nov 2021</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>{/* end card body */}
                        </div>{/* end card */}
                        <div className="card">
                          <div className="card-body">
                            <h5 className="card-title mb-4">Portfolio</h5>
                            <div className="d-flex flex-wrap gap-2">
                              <div>
                                <a href="javascript:void(0);" className="avatar-xs d-block">
                                  <span className="avatar-title rounded-circle fs-16 bg-body text-body">
                                    <i className="ri-github-fill" />
                                  </span>
                                </a>
                              </div>
                              <div>
                                <a href="javascript:void(0);" className="avatar-xs d-block">
                                  <span className="avatar-title rounded-circle fs-16 bg-primary">
                                    <i className="ri-global-fill" />
                                  </span>
                                </a>
                              </div>
                              <div>
                                <a href="javascript:void(0);" className="avatar-xs d-block">
                                  <span className="avatar-title rounded-circle fs-16 bg-success">
                                    <i className="ri-dribbble-fill" />
                                  </span>
                                </a>
                              </div>
                              <div>
                                <a href="javascript:void(0);" className="avatar-xs d-block">
                                  <span className="avatar-title rounded-circle fs-16 bg-danger">
                                    <i className="ri-pinterest-fill" />
                                  </span>
                                </a>
                              </div>
                            </div>
                          </div>{/* end card body */}
                        </div>{/* end card */}
                        <div className="card">
                          <div className="card-body">
                            <h5 className="card-title mb-4">Skills</h5>
                            <div className="d-flex flex-wrap gap-2 fs-15">
                              <a href="javascript:void(0);" className="badge bg-primary-subtle text-primary">Photoshop</a>
                              <a href="javascript:void(0);" className="badge bg-primary-subtle text-primary">illustrator</a>
                              <a href="javascript:void(0);" className="badge bg-primary-subtle text-primary">HTML</a>
                              <a href="javascript:void(0);" className="badge bg-primary-subtle text-primary">CSS</a>
                              <a href="javascript:void(0);" className="badge bg-primary-subtle text-primary">Javascript</a>
                              <a href="javascript:void(0);" className="badge bg-primary-subtle text-primary">Php</a>
                              <a href="javascript:void(0);" className="badge bg-primary-subtle text-primary">Python</a>
                            </div>
                          </div>{/* end card body */}
                        </div>{/* end card */}
                        <div className="card">
                          <div className="card-body">
                            <div className="d-flex align-items-center mb-4">
                              <div className="flex-grow-1">
                                <h5 className="card-title mb-0">Suggestions</h5>
                              </div>
                              <div className="flex-shrink-0">
                                <div className="dropdown">
                                  <a href="#" role="button" id="dropdownMenuLink2" data-bs-toggle="dropdown" aria-expanded="false">
                                    <i className="ri-more-2-fill fs-14" />
                                  </a>
                                  <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuLink2">
                                    <li><a className="dropdown-item" href="#">View</a></li>
                                    <li><a className="dropdown-item" href="#">Edit</a></li>
                                    <li><a className="dropdown-item" href="#">Delete</a></li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div className="d-flex align-items-center py-3">
                                <div className="avatar-xs flex-shrink-0 me-3">
                                  <img src="assets/images/users/avatar-3.jpg" alt className="img-fluid rounded-circle" />
                                </div>
                                <div className="flex-grow-1">
                                  <div>
                                    <h5 className="fs-14 mb-1">Esther James</h5>
                                    <p className="fs-13 text-muted mb-0">Frontend Developer</p>
                                  </div>
                                </div>
                                <div className="flex-shrink-0 ms-2">
                                  <button type="button" className="btn btn-sm btn-outline-success"><i className="ri-user-add-line align-middle" /></button>
                                </div>
                              </div>
                              <div className="d-flex align-items-center py-3">
                                <div className="avatar-xs flex-shrink-0 me-3">
                                  <img src="assets/images/users/avatar-4.jpg" alt className="img-fluid rounded-circle" />
                                </div>
                                <div className="flex-grow-1">
                                  <div>
                                    <h5 className="fs-14 mb-1">Jacqueline Steve</h5>
                                    <p className="fs-13 text-muted mb-0">UI/UX Designer</p>
                                  </div>
                                </div>
                                <div className="flex-shrink-0 ms-2">
                                  <button type="button" className="btn btn-sm btn-outline-success"><i className="ri-user-add-line align-middle" /></button>
                                </div>
                              </div>
                              <div className="d-flex align-items-center py-3">
                                <div className="avatar-xs flex-shrink-0 me-3">
                                  <img src="assets/images/users/avatar-5.jpg" alt className="img-fluid rounded-circle" />
                                </div>
                                <div className="flex-grow-1">
                                  <div>
                                    <h5 className="fs-14 mb-1">George Whalen</h5>
                                    <p className="fs-13 text-muted mb-0">Backend Developer</p>
                                  </div>
                                </div>
                                <div className="flex-shrink-0 ms-2">
                                  <button type="button" className="btn btn-sm btn-outline-success"><i className="ri-user-add-line align-middle" /></button>
                                </div>
                              </div>
                            </div>
                          </div>{/* end card body */}
                        </div>
                        {/*end card*/}
                        <div className="card">
                          <div className="card-body">
                            <div className="d-flex align-items-center mb-4">
                              <div className="flex-grow-1">
                                <h5 className="card-title mb-0">Popular Posts</h5>
                              </div>
                              <div className="flex-shrink-0">
                                <div className="dropdown">
                                  <a href="#" role="button" id="dropdownMenuLink1" data-bs-toggle="dropdown" aria-expanded="false">
                                    <i className="ri-more-2-fill fs-14" />
                                  </a>
                                  <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuLink1">
                                    <li><a className="dropdown-item" href="#">View</a></li>
                                    <li><a className="dropdown-item" href="#">Edit</a></li>
                                    <li><a className="dropdown-item" href="#">Delete</a></li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                            <div className="d-flex mb-4">
                              <div className="flex-shrink-0">
                                <img src="assets/images/small/img-4.jpg" alt height={50} className="rounded" />
                              </div>
                              <div className="flex-grow-1 ms-3 overflow-hidden">
                                <a href="javascript:void(0);">
                                  <h6 className="text-truncate fs-14">Design your apps in your own way</h6>
                                </a>
                                <p className="text-muted mb-0">15 Dec 2021</p>
                              </div>
                            </div>
                            <div className="d-flex mb-4">
                              <div className="flex-shrink-0">
                                <img src="assets/images/small/img-5.jpg" alt height={50} className="rounded" />
                              </div>
                              <div className="flex-grow-1 ms-3 overflow-hidden">
                                <a href="javascript:void(0);">
                                  <h6 className="text-truncate fs-14">Smartest Applications for Business</h6>
                                </a>
                                <p className="text-muted mb-0">28 Nov 2021</p>
                              </div>
                            </div>
                            <div className="d-flex">
                              <div className="flex-shrink-0">
                                <img src="assets/images/small/img-6.jpg" alt height={50} className="rounded" />
                              </div>
                              <div className="flex-grow-1 ms-3 overflow-hidden">
                                <a href="javascript:void(0);">
                                  <h6 className="text-truncate fs-14">How to get creative in your work</h6>
                                </a>
                                <p className="text-muted mb-0">21 Nov 2021</p>
                              </div>
                            </div>
                          </div>
                          {/*end card-body*/}
                        </div>
                        {/*end card*/}
                      </div>
                      {/*end col*/}
                      <div className="col-xxl-9">
                        <div className="card">
                          <div className="card-body">
                            <h5 className="card-title mb-3">About</h5>
                            <p>Hi I'm Anna Adame, It will be as simple as Occidental; in fact, it will be Occidental. To an English person, it will seem like simplified English, as a skeptical Cambridge friend of mine told me what Occidental is European languages are members of the same family.</p>
                            <p>You always want to make sure that your fonts work well together and try to limit the number of fonts you use to three or less. Experiment and play around with the fonts that you already have in the software you’re working with reputable font websites. This may be the most commonly encountered tip I received from the designers I spoke with. They highly encourage that you use different fonts in one design, but do not over-exaggerate and go overboard.</p>
                            <div className="row">
                              <div className="col-6 col-md-4">
                                <div className="d-flex mt-4">
                                  <div className="flex-shrink-0 avatar-xs align-self-center me-3">
                                    <div className="avatar-title bg-light rounded-circle fs-16 text-primary">
                                      <i className="ri-user-2-fill" />
                                    </div>
                                  </div>
                                  <div className="flex-grow-1 overflow-hidden">
                                    <p className="mb-1">Designation :</p>
                                    <h6 className="text-truncate mb-0">Lead Designer / Developer</h6>
                                  </div>
                                </div>
                              </div>
                              {/*end col*/}
                              <div className="col-6 col-md-4">
                                <div className="d-flex mt-4">
                                  <div className="flex-shrink-0 avatar-xs align-self-center me-3">
                                    <div className="avatar-title bg-light rounded-circle fs-16 text-primary">
                                      <i className="ri-global-line" />
                                    </div>
                                  </div>
                                  <div className="flex-grow-1 overflow-hidden">
                                    <p className="mb-1">Website :</p>
                                    <a href="#" className="fw-semibold">www.velzon.com</a>
                                  </div>
                                </div>
                              </div>
                              {/*end col*/}
                            </div>
                            {/*end row*/}
                          </div>
                          {/*end card-body*/}
                        </div>{/* end card */}
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="card">
                              <div className="card-header align-items-center d-flex">
                                <h4 className="card-title mb-0  me-2">Recent Activity</h4>
                                <div className="flex-shrink-0 ms-auto">
                                  <ul className="nav justify-content-end nav-tabs-custom rounded card-header-tabs border-bottom-0" role="tablist">
                                    <li className="nav-item">
                                      <a className="nav-link active" data-bs-toggle="tab" href="#today" role="tab">
                                        Today
                                      </a>
                                    </li>
                                    <li className="nav-item">
                                      <a className="nav-link" data-bs-toggle="tab" href="#weekly" role="tab">
                                        Weekly
                                      </a>
                                    </li>
                                    <li className="nav-item">
                                      <a className="nav-link" data-bs-toggle="tab" href="#monthly" role="tab">
                                        Monthly
                                      </a>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                              <div className="card-body">
                                <div className="tab-content text-muted">
                                  <div className="tab-pane active" id="today" role="tabpanel">
                                    <div className="profile-timeline">
                                      <div className="accordion accordion-flush" id="todayExample">
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="headingOne">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapseOne" aria-expanded="true">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0">
                                                  <img src="assets/images/users/avatar-2.jpg" alt className="avatar-xs rounded-circle" />
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    Jacqueline Steve
                                                  </h6>
                                                  <small className="text-muted">We has changed 2 attributes on 05:16PM</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                          <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                                            <div className="accordion-body ms-2 ps-5">
                                              In an awareness campaign, it is vital for people to begin put 2 and 2 together and begin to recognize your cause. Too much or too little spacing, as in the example below, can make things unpleasant for the reader. The goal is to make your text as comfortable to read as possible. A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart.
                                            </div>
                                          </div>
                                        </div>
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="headingTwo">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapseTwo" aria-expanded="false">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0 avatar-xs">
                                                  <div className="avatar-title bg-light text-success rounded-circle">
                                                    M
                                                  </div>
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    Megan Elmore
                                                  </h6>
                                                  <small className="text-muted">Adding a new event with attachments - 04:45PM</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                          <div id="collapseTwo" className="accordion-collapse collapse show" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                                            <div className="accordion-body ms-2 ps-5">
                                              <div className="row g-2">
                                                <div className="col-auto">
                                                  <div className="d-flex border border-dashed p-2 rounded position-relative">
                                                    <div className="flex-shrink-0">
                                                      <i className="ri-image-2-line fs-17 text-danger" />
                                                    </div>
                                                    <div className="flex-grow-1 ms-2">
                                                      <h6>
                                                        <a href="javascript:void(0);" className="stretched-link">Business Template - UI/UX design</a>
                                                      </h6>
                                                      <small>685 KB</small>
                                                    </div>
                                                  </div>
                                                </div>
                                                <div className="col-auto">
                                                  <div className="d-flex border border-dashed p-2 rounded position-relative">
                                                    <div className="flex-shrink-0">
                                                      <i className="ri-file-zip-line fs-17 text-info" />
                                                    </div>
                                                    <div className="flex-grow-1 ms-2">
                                                      <h6>
                                                        <a href="javascript:void(0);" className="stretched-link">Bank Management System - PSD</a>
                                                      </h6>
                                                      <small>8.78 MB</small>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="headingThree">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapsethree" aria-expanded="false">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0">
                                                  <img src="assets/images/users/avatar-5.jpg" alt className="avatar-xs rounded-circle" />
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1"> New ticket received</h6>
                                                  <small className="text-muted mb-2">User <span className="text-secondary">Erica245</span> submitted a ticket - 02:33PM</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                        </div>
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="headingFour">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapseFour" aria-expanded="true">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0 avatar-xs">
                                                  <div className="avatar-title bg-light text-muted rounded-circle">
                                                    <i className="ri-user-3-fill" />
                                                  </div>
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    Nancy Martino
                                                  </h6>
                                                  <small className="text-muted">Commented on 12:57PM</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                          <div id="collapseFour" className="accordion-collapse collapse show" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
                                            <div className="accordion-body ms-2 ps-5 fst-italic">
                                              " A wonderful serenity has
                                              taken possession of my
                                              entire soul, like these
                                              sweet mornings of spring
                                              which I enjoy with my whole
                                              heart. Each design is a new,
                                              unique piece of art birthed
                                              into this world, and while
                                              you have the opportunity to
                                              be creative and make your
                                              own style choices. "
                                            </div>
                                          </div>
                                        </div>
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="headingFive">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapseFive" aria-expanded="true">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0">
                                                  <img src="assets/images/users/avatar-7.jpg" alt className="avatar-xs rounded-circle" />
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    Lewis Arnold
                                                  </h6>
                                                  <small className="text-muted">Create new project buildng product - 10:05AM</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                          <div id="collapseFive" className="accordion-collapse collapse show" aria-labelledby="headingFive" data-bs-parent="#accordionExample">
                                            <div className="accordion-body ms-2 ps-5">
                                              <p className="text-muted mb-2"> Every team project can have a velzon. Use the velzon to share information with your team to understand and contribute to your project.</p>
                                              <div className="avatar-group">
                                                <a href="javascript: void(0);" className="avatar-group-item" data-bs-toggle="tooltip" data-bs-trigger="hover" data-bs-placement="top" title data-bs-original-title="Christi">
                                                  <img src="assets/images/users/avatar-4.jpg" alt className="rounded-circle avatar-xs" />
                                                </a>
                                                <a href="javascript: void(0);" className="avatar-group-item" data-bs-toggle="tooltip" data-bs-trigger="hover" data-bs-placement="top" title data-bs-original-title="Frank Hook">
                                                  <img src="assets/images/users/avatar-3.jpg" alt className="rounded-circle avatar-xs" />
                                                </a>
                                                <a href="javascript: void(0);" className="avatar-group-item" data-bs-toggle="tooltip" data-bs-trigger="hover" data-bs-placement="top" title data-bs-original-title=" Ruby">
                                                  <div className="avatar-xs">
                                                    <div className="avatar-title rounded-circle bg-light text-primary">
                                                      R
                                                    </div>
                                                  </div>
                                                </a>
                                                <a href="javascript: void(0);" className="avatar-group-item" data-bs-toggle="tooltip" data-bs-trigger="hover" data-bs-placement="top" title data-bs-original-title="more">
                                                  <div className="avatar-xs">
                                                    <div className="avatar-title rounded-circle">
                                                      2+
                                                    </div>
                                                  </div>
                                                </a>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      {/*end accordion*/}
                                    </div>
                                  </div>
                                  <div className="tab-pane" id="weekly" role="tabpanel">
                                    <div className="profile-timeline">
                                      <div className="accordion accordion-flush" id="weeklyExample">
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="heading6">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapse6" aria-expanded="true">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0">
                                                  <img src="assets/images/users/avatar-3.jpg" alt className="avatar-xs rounded-circle" />
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    Joseph Parker
                                                  </h6>
                                                  <small className="text-muted">New people joined with our company - Yesterday</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                          <div id="collapse6" className="accordion-collapse collapse show" aria-labelledby="heading6" data-bs-parent="#accordionExample">
                                            <div className="accordion-body ms-2 ps-5">
                                              It makes a statement, it’s
                                              impressive graphic design.
                                              Increase or decrease the
                                              letter spacing depending on
                                              the situation and try, try
                                              again until it looks right,
                                              and each letter has the
                                              perfect spot of its own.
                                            </div>
                                          </div>
                                        </div>
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="heading7">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapse7" aria-expanded="false">
                                              <div className="d-flex">
                                                <div className="avatar-xs">
                                                  <div className="avatar-title rounded-circle bg-light text-danger">
                                                    <i className="ri-shopping-bag-line" />
                                                  </div>
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    Your order is placed <span className="badge bg-success-subtle text-success align-middle">Completed</span>
                                                  </h6>
                                                  <small className="text-muted">These customers can rest assured their order has been placed - 1 week Ago</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                        </div>
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="heading8">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapse8" aria-expanded="true">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0 avatar-xs">
                                                  <div className="avatar-title bg-light text-success rounded-circle">
                                                    <i className="ri-home-3-line" />
                                                  </div>
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    Velzon admin dashboard templates layout upload
                                                  </h6>
                                                  <small className="text-muted">We talked about a project on linkedin - 1 week Ago</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                          <div id="collapse8" className="accordion-collapse collapse show" aria-labelledby="heading8" data-bs-parent="#accordionExample">
                                            <div className="accordion-body ms-2 ps-5 fst-italic">
                                              Powerful, clean &amp; modern
                                              responsive bootstrap 5 admin
                                              template. The maximum file
                                              size for uploads in this demo :
                                              <div className="row mt-2">
                                                <div className="col-xxl-6">
                                                  <div className="row border border-dashed gx-2 p-2">
                                                    <div className="col-3">
                                                      <img src="assets/images/small/img-3.jpg" alt className="img-fluid rounded" />
                                                    </div>
                                                    {/*end col*/}
                                                    <div className="col-3">
                                                      <img src="assets/images/small/img-5.jpg" alt className="img-fluid rounded" />
                                                    </div>
                                                    {/*end col*/}
                                                    <div className="col-3">
                                                      <img src="assets/images/small/img-7.jpg" alt className="img-fluid rounded" />
                                                    </div>
                                                    {/*end col*/}
                                                    <div className="col-3">
                                                      <img src="assets/images/small/img-9.jpg" alt className="img-fluid rounded" />
                                                    </div>
                                                    {/*end col*/}
                                                  </div>
                                                  {/*end row*/}
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="heading9">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapse9" aria-expanded="false">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0">
                                                  <img src="assets/images/users/avatar-6.jpg" alt className="avatar-xs rounded-circle" />
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    New ticket created <span className="badge bg-info-subtle text-info align-middle">Inprogress</span>
                                                  </h6>
                                                  <small className="text-muted mb-2">User <span className="text-secondary">Jack365</span> submitted a ticket - 2 week Ago</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                        </div>
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="heading10">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapse10" aria-expanded="true">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0">
                                                  <img src="assets/images/users/avatar-5.jpg" alt className="avatar-xs rounded-circle" />
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    Jennifer Carter
                                                  </h6>
                                                  <small className="text-muted">Commented - 4 week Ago</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                          <div id="collapse10" className="accordion-collapse collapse show" aria-labelledby="heading10" data-bs-parent="#accordionExample">
                                            <div className="accordion-body ms-2 ps-5">
                                              <p className="text-muted fst-italic mb-2">
                                                " This is an awesome
                                                admin dashboard
                                                template. It is
                                                extremely well
                                                structured and uses
                                                state of the art
                                                components (e.g. one of
                                                the only templates using
                                                boostrap 5.1.3 so far).
                                                I integrated it into a
                                                Rails 6 project. Needs
                                                manual integration work
                                                of course but the
                                                template structure made
                                                it easy. "</p>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      {/*end accordion*/}
                                    </div>
                                  </div>
                                  <div className="tab-pane" id="monthly" role="tabpanel">
                                    <div className="profile-timeline">
                                      <div className="accordion accordion-flush" id="monthlyExample">
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="heading11">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapse11" aria-expanded="false">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0 avatar-xs">
                                                  <div className="avatar-title bg-light text-success rounded-circle">
                                                    M
                                                  </div>
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    Megan Elmore
                                                  </h6>
                                                  <small className="text-muted">Adding a new event with attachments - 1 month Ago.</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                          <div id="collapse11" className="accordion-collapse collapse show" aria-labelledby="heading11" data-bs-parent="#accordionExample">
                                            <div className="accordion-body ms-2 ps-5">
                                              <div className="row g-2">
                                                <div className="col-auto">
                                                  <div className="d-flex border border-dashed p-2 rounded position-relative">
                                                    <div className="flex-shrink-0">
                                                      <i className="ri-image-2-line fs-17 text-danger" />
                                                    </div>
                                                    <div className="flex-grow-1 ms-2">
                                                      <h6>
                                                        <a href="javascript:void(0);" className="stretched-link">Business Template - UI/UX design</a>
                                                      </h6>
                                                      <small>685 KB</small>
                                                    </div>
                                                  </div>
                                                </div>
                                                <div className="col-auto">
                                                  <div className="d-flex border border-dashed p-2 rounded position-relative">
                                                    <div className="flex-shrink-0">
                                                      <i className="ri-file-zip-line fs-17 text-info" />
                                                    </div>
                                                    <div className="flex-grow-1 ms-2">
                                                      <h6>
                                                        <a href="javascript:void(0);" className="stretched-link">Bank Management System - PSD</a>
                                                      </h6>
                                                      <small>8.78 MB</small>
                                                    </div>
                                                  </div>
                                                </div>
                                                <div className="col-auto">
                                                  <div className="d-flex border border-dashed p-2 rounded position-relative">
                                                    <div className="flex-shrink-0">
                                                      <i className="ri-file-zip-line fs-17 text-info" />
                                                    </div>
                                                    <div className="flex-grow-1 ms-2">
                                                      <h6>
                                                        <a href="javascript:void(0);" className="stretched-link">Bank Management System - PSD</a>
                                                      </h6>
                                                      <small>8.78 MB</small>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="heading12">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapse12" aria-expanded="true">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0">
                                                  <img src="assets/images/users/avatar-2.jpg" alt className="avatar-xs rounded-circle" />
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    Jacqueline Steve
                                                  </h6>
                                                  <small className="text-muted">We has changed 2 attributes on 3 month Ago</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                          <div id="collapse12" className="accordion-collapse collapse show" aria-labelledby="heading12" data-bs-parent="#accordionExample">
                                            <div className="accordion-body ms-2 ps-5">
                                              In an awareness campaign, it
                                              is vital for people to begin
                                              put 2 and 2 together and
                                              begin to recognize your
                                              cause. Too much or too
                                              little spacing, as in the
                                              example below, can make
                                              things unpleasant for the
                                              reader. The goal is to make
                                              your text as comfortable to
                                              read as possible. A
                                              wonderful serenity has taken
                                              possession of my entire
                                              soul, like these sweet
                                              mornings of spring which I
                                              enjoy with my whole heart.
                                            </div>
                                          </div>
                                        </div>
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="heading13">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapse13" aria-expanded="false">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0">
                                                  <img src="assets/images/users/avatar-5.jpg" alt className="avatar-xs rounded-circle" />
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    New ticket received
                                                  </h6>
                                                  <small className="text-muted mb-2">User <span className="text-secondary">Erica245</span> submitted a ticket - 5 month Ago</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                        </div>
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="heading14">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapse14" aria-expanded="true">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0 avatar-xs">
                                                  <div className="avatar-title bg-light text-muted rounded-circle">
                                                    <i className="ri-user-3-fill" />
                                                  </div>
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    Nancy Martino
                                                  </h6>
                                                  <small className="text-muted">Commented on 24 Nov, 2021.</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                          <div id="collapse14" className="accordion-collapse collapse show" aria-labelledby="heading14" data-bs-parent="#accordionExample">
                                            <div className="accordion-body ms-2 ps-5 fst-italic">
                                              " A wonderful serenity has
                                              taken possession of my
                                              entire soul, like these
                                              sweet mornings of spring
                                              which I enjoy with my whole
                                              heart. Each design is a new,
                                              unique piece of art birthed
                                              into this world, and while
                                              you have the opportunity to
                                              be creative and make your
                                              own style choices. "
                                            </div>
                                          </div>
                                        </div>
                                        <div className="accordion-item border-0">
                                          <div className="accordion-header" id="heading15">
                                            <a className="accordion-button p-2 shadow-none" data-bs-toggle="collapse" href="#collapse15" aria-expanded="true">
                                              <div className="d-flex">
                                                <div className="flex-shrink-0">
                                                  <img src="assets/images/users/avatar-7.jpg" alt className="avatar-xs rounded-circle" />
                                                </div>
                                                <div className="flex-grow-1 ms-3">
                                                  <h6 className="fs-14 mb-1">
                                                    Lewis Arnold
                                                  </h6>
                                                  <small className="text-muted">Create new project buildng product - 8 month Ago</small>
                                                </div>
                                              </div>
                                            </a>
                                          </div>
                                          <div id="collapse15" className="accordion-collapse collapse show" aria-labelledby="heading15" data-bs-parent="#accordionExample">
                                            <div className="accordion-body ms-2 ps-5">
                                              <p className="text-muted mb-2">
                                                Every team project can
                                                have a velzon. Use the
                                                velzon to share
                                                information with your
                                                team to understand and
                                                contribute to your
                                                project.</p>
                                              <div className="avatar-group">
                                                <a href="javascript: void(0);" className="avatar-group-item" data-bs-toggle="tooltip" data-bs-trigger="hover" data-bs-placement="top" title data-bs-original-title="Christi">
                                                  <img src="assets/images/users/avatar-4.jpg" alt className="rounded-circle avatar-xs" />
                                                </a>
                                                <a href="javascript: void(0);" className="avatar-group-item" data-bs-toggle="tooltip" data-bs-trigger="hover" data-bs-placement="top" title data-bs-original-title="Frank Hook">
                                                  <img src="assets/images/users/avatar-3.jpg" alt className="rounded-circle avatar-xs" />
                                                </a>
                                                <a href="javascript: void(0);" className="avatar-group-item" data-bs-toggle="tooltip" data-bs-trigger="hover" data-bs-placement="top" title data-bs-original-title=" Ruby">
                                                  <div className="avatar-xs">
                                                    <div className="avatar-title rounded-circle bg-light text-primary">
                                                      R
                                                    </div>
                                                  </div>
                                                </a>
                                                <a href="javascript: void(0);" className="avatar-group-item" data-bs-toggle="tooltip" data-bs-trigger="hover" data-bs-placement="top" title data-bs-original-title="more">
                                                  <div className="avatar-xs">
                                                    <div className="avatar-title rounded-circle">
                                                      2+
                                                    </div>
                                                  </div>
                                                </a>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      {/*end accordion*/}
                                    </div>
                                  </div>
                                </div>
                              </div>{/* end card body */}
                            </div>{/* end card */}
                          </div>{/* end col */}
                        </div>{/* end row */}
                        <div className="card">
                          <div className="card-body">
                            <h5 className="card-title">Projects</h5>
                            {/* Swiper */}
                            <div className="swiper project-swiper mt-n4">
                              <div className="d-flex justify-content-end gap-2 mb-2">
                                <div className="slider-button-prev">
                                  <div className="avatar-title fs-18 rounded px-1">
                                    <i className="ri-arrow-left-s-line" />
                                  </div>
                                </div>
                                <div className="slider-button-next">
                                  <div className="avatar-title fs-18 rounded px-1">
                                    <i className="ri-arrow-right-s-line" />
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-wrapper">
                                <div className="swiper-slide">
                                  <div className="card profile-project-card shadow-none profile-project-success mb-0">
                                    <div className="card-body p-4">
                                      <div className="d-flex">
                                        <div className="flex-grow-1 text-muted overflow-hidden">
                                          <h5 className="fs-14 text-truncate mb-1">
                                            <a href="#" className="text-body">ABC Project Customization</a>
                                          </h5>
                                          <p className="text-muted text-truncate mb-0"> Last Update : <span className="fw-semibold text-body">4 hr Ago</span></p>
                                        </div>
                                        <div className="flex-shrink-0 ms-2">
                                          <div className="badge bg-warning-subtle text-warning fs-10"> Inprogress</div>
                                        </div>
                                      </div>
                                      <div className="d-flex mt-4">
                                        <div className="flex-grow-1">
                                          <div className="d-flex align-items-center gap-2">
                                            <div>
                                              <h5 className="fs-12 text-muted mb-0"> Members :</h5>
                                            </div>
                                            <div className="avatar-group">
                                              <div className="avatar-group-item">
                                                <div className="avatar-xs">
                                                  <img src="assets/images/users/avatar-4.jpg" alt className="rounded-circle img-fluid" />
                                                </div>
                                              </div>
                                              <div className="avatar-group-item">
                                                <div className="avatar-xs">
                                                  <img src="assets/images/users/avatar-5.jpg" alt className="rounded-circle img-fluid" />
                                                </div>
                                              </div>
                                              <div className="avatar-group-item">
                                                <div className="avatar-xs">
                                                  <div className="avatar-title rounded-circle bg-light text-primary">
                                                    A
                                                  </div>
                                                </div>
                                              </div>
                                              <div className="avatar-group-item">
                                                <div className="avatar-xs">
                                                  <img src="assets/images/users/avatar-2.jpg" alt className="rounded-circle img-fluid" />
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    {/* end card body */}
                                  </div>
                                  {/* end card */}
                                </div>
                                {/* end slide item */}
                                <div className="swiper-slide">
                                  <div className="card profile-project-card shadow-none profile-project-danger mb-0">
                                    <div className="card-body p-4">
                                      <div className="d-flex">
                                        <div className="flex-grow-1 text-muted overflow-hidden">
                                          <h5 className="fs-14 text-truncate mb-1">
                                            <a href="#" className="text-body">Client - John</a>
                                          </h5>
                                          <p className="text-muted text-truncate mb-0"> Last Update : <span className="fw-semibold text-body">1 hr Ago</span></p>
                                        </div>
                                        <div className="flex-shrink-0 ms-2">
                                          <div className="badge bg-success-subtle text-success fs-10"> Completed</div>
                                        </div>
                                      </div>
                                      <div className="d-flex mt-4">
                                        <div className="flex-grow-1">
                                          <div className="d-flex align-items-center gap-2">
                                            <div>
                                              <h5 className="fs-12 text-muted mb-0"> Members :</h5>
                                            </div>
                                            <div className="avatar-group">
                                              <div className="avatar-group-item">
                                                <div className="avatar-xs">
                                                  <img src="assets/images/users/avatar-2.jpg" alt className="rounded-circle img-fluid" />
                                                </div>
                                              </div>
                                              <div className="avatar-group-item">
                                                <div className="avatar-xs">
                                                  <div className="avatar-title rounded-circle bg-light text-primary">
                                                    C
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>{/* end card body */}
                                  </div>{/* end card */}
                                </div>{/* end slide item */}
                                <div className="swiper-slide">
                                  <div className="card profile-project-card shadow-none profile-project-info mb-0">
                                    <div className="card-body p-4">
                                      <div className="d-flex">
                                        <div className="flex-grow-1 text-muted overflow-hidden">
                                          <h5 className="fs-14 text-truncate mb-1">
                                            <a href="#" className="text-body">Brand logo Design</a>
                                          </h5>
                                          <p className="text-muted text-truncate mb-0">Last Update : <span className="fw-semibold text-body">2 hr Ago</span></p>
                                        </div>
                                        <div className="flex-shrink-0 ms-2">
                                          <div className="badge bg-warning-subtle text-warning fs-10"> Inprogress</div>
                                        </div>
                                      </div>
                                      <div className="d-flex mt-4">
                                        <div className="flex-grow-1">
                                          <div className="d-flex align-items-center gap-2">
                                            <div>
                                              <h5 className="fs-12 text-muted mb-0"> Members :</h5>
                                            </div>
                                            <div className="avatar-group">
                                              <div className="avatar-group-item">
                                                <div className="avatar-xs">
                                                  <img src="assets/images/users/avatar-5.jpg" alt className="rounded-circle img-fluid" />
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>{/* end card body */}
                                  </div>{/* end card */}
                                </div>{/* end slide item */}
                                <div className="swiper-slide">
                                  <div className="card profile-project-card shadow-none profile-project-danger mb-0">
                                    <div className="card-body p-4">
                                      <div className="d-flex">
                                        <div className="flex-grow-1 text-muted overflow-hidden">
                                          <h5 className="fs-14 text-truncate mb-1">
                                            <a href="#" className="text-body">Project update</a>
                                          </h5>
                                          <p className="text-muted text-truncate mb-0"> Last Update : <span className="fw-semibold text-body">4 hr Ago</span></p>
                                        </div>
                                        <div className="flex-shrink-0 ms-2">
                                          <div className="badge bg-success-subtle text-success fs-10"> Completed</div>
                                        </div>
                                      </div>
                                      <div className="d-flex mt-4">
                                        <div className="flex-grow-1">
                                          <div className="d-flex align-items-center gap-2">
                                            <div>
                                              <h5 className="fs-12 text-muted mb-0"> Members :</h5>
                                            </div>
                                            <div className="avatar-group">
                                              <div className="avatar-group-item">
                                                <div className="avatar-xs">
                                                  <img src="assets/images/users/avatar-4.jpg" alt className="rounded-circle img-fluid" />
                                                </div>
                                              </div>
                                              <div className="avatar-group-item">
                                                <div className="avatar-xs">
                                                  <img src="assets/images/users/avatar-5.jpg" alt className="rounded-circle img-fluid" />
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    {/* end card body */}
                                  </div>
                                  {/* end card */}
                                </div>
                                {/* end slide item */}
                                <div className="swiper-slide">
                                  <div className="card profile-project-card shadow-none profile-project-warning mb-0">
                                    <div className="card-body p-4">
                                      <div className="d-flex">
                                        <div className="flex-grow-1 text-muted overflow-hidden">
                                          <h5 className="fs-14 text-truncate mb-1">
                                            <a href="#" className="text-body">Chat App</a>
                                          </h5>
                                          <p className="text-muted text-truncate mb-0"> Last Update : <span className="fw-semibold text-body">1 hr Ago</span></p>
                                        </div>
                                        <div className="flex-shrink-0 ms-2">
                                          <div className="badge bg-warning-subtle text-warning fs-10"> Inprogress</div>
                                        </div>
                                      </div>
                                      <div className="d-flex mt-4">
                                        <div className="flex-grow-1">
                                          <div className="d-flex align-items-center gap-2">
                                            <div>
                                              <h5 className="fs-12 text-muted mb-0"> Members :</h5>
                                            </div>
                                            <div className="avatar-group">
                                              <div className="avatar-group-item">
                                                <div className="avatar-xs">
                                                  <img src="assets/images/users/avatar-4.jpg" alt className="rounded-circle img-fluid" />
                                                </div>
                                              </div>
                                              <div className="avatar-group-item">
                                                <div className="avatar-xs">
                                                  <img src="assets/images/users/avatar-5.jpg" alt className="rounded-circle img-fluid" />
                                                </div>
                                              </div>
                                              <div className="avatar-group-item">
                                                <div className="avatar-xs">
                                                  <div className="avatar-title rounded-circle bg-light text-primary">
                                                    A
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    {/* end card body */}
                                  </div>
                                  {/* end card */}
                                </div>
                                {/* end slide item */}
                              </div>
                            </div>
                          </div>
                          {/* end card body */}
                        </div>{/* end card */}
                      </div>
                      {/*end col*/}
                    </div>
                    {/*end row*/}
                  </div>
                  <div className="tab-pane fade" id="activities" role="tabpanel">
                    <div className="card">
                      <div className="card-body">
                        <h5 className="card-title mb-3">Activities</h5>
                        <div className="acitivity-timeline">
                          <div className="acitivity-item d-flex">
                            <div className="flex-shrink-0">
                              <img src="assets/images/users/avatar-1.jpg" alt className="avatar-xs rounded-circle acitivity-avatar" />
                            </div>
                            <div className="flex-grow-1 ms-3">
                              <h6 className="mb-1">Oliver Phillips <span className="badge bg-primary-subtle text-primary align-middle">New</span></h6>
                              <p className="text-muted mb-2">We talked about a project on linkedin.</p>
                              <small className="mb-0 text-muted">Today</small>
                            </div>
                          </div>
                          <div className="acitivity-item py-3 d-flex">
                            <div className="flex-shrink-0 avatar-xs acitivity-avatar">
                              <div className="avatar-title bg-success-subtle text-success rounded-circle">
                                N
                              </div>
                            </div>
                            <div className="flex-grow-1 ms-3">
                              <h6 className="mb-1">Nancy Martino <span className="badge bg-secondary-subtle text-secondary align-middle">In Progress</span></h6>
                              <p className="text-muted mb-2"><i className="ri-file-text-line align-middle ms-2" /> Create new project Buildng product</p>
                              <div className="avatar-group mb-2">
                                <a href="javascript: void(0);" className="avatar-group-item" data-bs-toggle="tooltip" data-bs-placement="top" title data-bs-original-title="Christi">
                                  <img src="assets/images/users/avatar-4.jpg" alt className="rounded-circle avatar-xs" />
                                </a>
                                <a href="javascript: void(0);" className="avatar-group-item" data-bs-toggle="tooltip" data-bs-placement="top" title data-bs-original-title="Frank Hook">
                                  <img src="assets/images/users/avatar-3.jpg" alt className="rounded-circle avatar-xs" />
                                </a>
                                <a href="javascript: void(0);" className="avatar-group-item" data-bs-toggle="tooltip" data-bs-placement="top" title data-bs-original-title=" Ruby">
                                  <div className="avatar-xs">
                                    <div className="avatar-title rounded-circle bg-light text-primary">
                                      R
                                    </div>
                                  </div>
                                </a>
                                <a href="javascript: void(0);" className="avatar-group-item" data-bs-toggle="tooltip" data-bs-placement="top" title data-bs-original-title="more">
                                  <div className="avatar-xs">
                                    <div className="avatar-title rounded-circle">
                                      2+
                                    </div>
                                  </div>
                                </a>
                              </div>
                              <small className="mb-0 text-muted">Yesterday</small>
                            </div>
                          </div>
                          <div className="acitivity-item py-3 d-flex">
                            <div className="flex-shrink-0">
                              <img src="assets/images/users/avatar-2.jpg" alt className="avatar-xs rounded-circle acitivity-avatar" />
                            </div>
                            <div className="flex-grow-1 ms-3">
                              <h6 className="mb-1">Natasha Carey <span className="badge bg-success-subtle text-success align-middle">Completed</span>
                              </h6>
                              <p className="text-muted mb-2">Adding a new event with attachments</p>
                              <div className="row">
                                <div className="col-xxl-4">
                                  <div className="row border border-dashed gx-2 p-2 mb-2">
                                    <div className="col-4">
                                      <img src="assets/images/small/img-2.jpg" alt className="img-fluid rounded" />
                                    </div>
                                    {/*end col*/}
                                    <div className="col-4">
                                      <img src="assets/images/small/img-3.jpg" alt className="img-fluid rounded" />
                                    </div>
                                    {/*end col*/}
                                    <div className="col-4">
                                      <img src="assets/images/small/img-4.jpg" alt className="img-fluid rounded" />
                                    </div>
                                    {/*end col*/}
                                  </div>
                                  {/*end row*/}
                                </div>
                              </div>
                              <small className="mb-0 text-muted">25 Nov</small>
                            </div>
                          </div>
                          <div className="acitivity-item py-3 d-flex">
                            <div className="flex-shrink-0">
                              <img src="assets/images/users/avatar-6.jpg" alt className="avatar-xs rounded-circle acitivity-avatar" />
                            </div>
                            <div className="flex-grow-1 ms-3">
                              <h6 className="mb-1">Bethany Johnson</h6>
                              <p className="text-muted mb-2">added a new member to velzon dashboard</p>
                              <small className="mb-0 text-muted">19 Nov</small>
                            </div>
                          </div>
                          <div className="acitivity-item py-3 d-flex">
                            <div className="flex-shrink-0">
                              <div className="avatar-xs acitivity-avatar">
                                <div className="avatar-title rounded-circle bg-danger-subtle text-danger">
                                  <i className="ri-shopping-bag-line" />
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1 ms-3">
                              <h6 className="mb-1">Your order is placed <span className="badge bg-danger-subtle text-danger align-middle ms-1">Out of Delivery</span></h6>
                              <p className="text-muted mb-2">These customers can rest assured their order has been placed.</p>
                              <small className="mb-0 text-muted">16 Nov</small>
                            </div>
                          </div>
                          <div className="acitivity-item py-3 d-flex">
                            <div className="flex-shrink-0">
                              <img src="assets/images/users/avatar-7.jpg" alt className="avatar-xs rounded-circle acitivity-avatar" />
                            </div>
                            <div className="flex-grow-1 ms-3">
                              <h6 className="mb-1">Lewis Pratt</h6>
                              <p className="text-muted mb-2">They all have something to say
                                beyond the words on the page. They can come across as
                                casual or neutral, exotic or graphic. </p>
                              <small className="mb-0 text-muted">22 Oct</small>
                            </div>
                          </div>
                          <div className="acitivity-item py-3 d-flex">
                            <div className="flex-shrink-0">
                              <div className="avatar-xs acitivity-avatar">
                                <div className="avatar-title rounded-circle bg-info-subtle text-info">
                                  <i className="ri-line-chart-line" />
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1 ms-3">
                              <h6 className="mb-1">Monthly sales report</h6>
                              <p className="text-muted mb-2">
                                <span className="text-danger">2 days left</span> notification to submit the monthly sales report. <a href="javascript:void(0);" className="link-warning text-decoration-underline">Reports Builder</a>
                              </p>
                              <small className="mb-0 text-muted">15 Oct</small>
                            </div>
                          </div>
                          <div className="acitivity-item d-flex">
                            <div className="flex-shrink-0">
                              <img src="assets/images/users/avatar-8.jpg" alt className="avatar-xs rounded-circle acitivity-avatar" />
                            </div>
                            <div className="flex-grow-1 ms-3">
                              <h6 className="mb-1">New ticket received <span className="badge bg-success-subtle text-success align-middle">Completed</span></h6>
                              <p className="text-muted mb-2">User <span className="text-secondary">Erica245</span> submitted a ticket.</p>
                              <small className="mb-0 text-muted">26 Aug</small>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/*end card-body*/}
                    </div>
                    {/*end card*/}
                  </div>
                  {/*end tab-pane*/}
                  <div className="tab-pane fade" id="projects" role="tabpanel">
                    <div className="card">
                      <div className="card-body">
                        <div className="row">
                          <div className="col-xxl-3 col-sm-6">
                            <div className="card profile-project-card shadow-none profile-project-warning">
                              <div className="card-body p-4">
                                <div className="d-flex">
                                  <div className="flex-grow-1 text-muted overflow-hidden">
                                    <h5 className="fs-14 text-truncate"><a href="#" className="text-body">Chat App Update</a></h5>
                                    <p className="text-muted text-truncate mb-0">Last Update : <span className="fw-semibold text-body">2 year Ago</span></p>
                                  </div>
                                  <div className="flex-shrink-0 ms-2">
                                    <div className="badge bg-warning-subtle text-warning fs-10">Inprogress</div>
                                  </div>
                                </div>
                                <div className="d-flex mt-4">
                                  <div className="flex-grow-1">
                                    <div className="d-flex align-items-center gap-2">
                                      <div>
                                        <h5 className="fs-12 text-muted mb-0">Members :</h5>
                                      </div>
                                      <div className="avatar-group">
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-1.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-3.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <div className="avatar-title rounded-circle bg-light text-primary">
                                              J
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end card body */}
                            </div>
                            {/* end card */}
                          </div>
                          {/*end col*/}
                          <div className="col-xxl-3 col-sm-6">
                            <div className="card profile-project-card shadow-none profile-project-success">
                              <div className="card-body p-4">
                                <div className="d-flex">
                                  <div className="flex-grow-1 text-muted overflow-hidden">
                                    <h5 className="fs-14 text-truncate"><a href="#" className="text-body">ABC Project Customization</a></h5>
                                    <p className="text-muted text-truncate mb-0">Last Update : <span className="fw-semibold text-body">2 month Ago</span></p>
                                  </div>
                                  <div className="flex-shrink-0 ms-2">
                                    <div className="badge bg-primary-subtle text-primary fs-10"> Progress</div>
                                  </div>
                                </div>
                                <div className="d-flex mt-4">
                                  <div className="flex-grow-1">
                                    <div className="d-flex align-items-center gap-2">
                                      <div>
                                        <h5 className="fs-12 text-muted mb-0">Members :</h5>
                                      </div>
                                      <div className="avatar-group">
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-8.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-7.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-6.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <div className="avatar-title rounded-circle bg-primary">
                                              2+
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end card body */}
                            </div>
                            {/* end card */}
                          </div>
                          {/*end col*/}
                          <div className="col-xxl-3 col-sm-6">
                            <div className="card profile-project-card shadow-none profile-project-info">
                              <div className="card-body p-4">
                                <div className="d-flex">
                                  <div className="flex-grow-1 text-muted overflow-hidden">
                                    <h5 className="fs-14 text-truncate"><a href="#" className="text-body">Client - Frank Hook</a></h5>
                                    <p className="text-muted text-truncate mb-0">Last Update : <span className="fw-semibold text-body">1 hr Ago</span></p>
                                  </div>
                                  <div className="flex-shrink-0 ms-2">
                                    <div className="badge bg-info-subtle text-info fs-10">New</div>
                                  </div>
                                </div>
                                <div className="d-flex mt-4">
                                  <div className="flex-grow-1">
                                    <div className="d-flex align-items-center gap-2">
                                      <div>
                                        <h5 className="fs-12 text-muted mb-0"> Members :</h5>
                                      </div>
                                      <div className="avatar-group">
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-4.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <div className="avatar-title rounded-circle bg-light text-primary">
                                              M
                                            </div>
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-3.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end card body */}
                            </div>
                            {/* end card */}
                          </div>
                          {/*end col*/}
                          <div className="col-xxl-3 col-sm-6">
                            <div className="card profile-project-card shadow-none profile-project-primary">
                              <div className="card-body p-4">
                                <div className="d-flex">
                                  <div className="flex-grow-1 text-muted overflow-hidden">
                                    <h5 className="fs-14 text-truncate"><a href="#" className="text-body">Velzon Project</a></h5>
                                    <p className="text-muted text-truncate mb-0">Last Update : <span className="fw-semibold text-body">11 hr Ago</span></p>
                                  </div>
                                  <div className="flex-shrink-0 ms-2">
                                    <div className="badge bg-success-subtle text-success fs-10">Completed</div>
                                  </div>
                                </div>
                                <div className="d-flex mt-4">
                                  <div className="flex-grow-1">
                                    <div className="d-flex align-items-center gap-2">
                                      <div>
                                        <h5 className="fs-12 text-muted mb-0">Members :</h5>
                                      </div>
                                      <div className="avatar-group">
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-7.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-5.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end card body */}
                            </div>
                            {/* end card */}
                          </div>
                          {/*end col*/}
                          <div className="col-xxl-3 col-sm-6">
                            <div className="card profile-project-card shadow-none profile-project-danger">
                              <div className="card-body p-4">
                                <div className="d-flex">
                                  <div className="flex-grow-1 text-muted overflow-hidden">
                                    <h5 className="fs-14 text-truncate"><a href="#" className="text-body">Brand Logo Design</a></h5>
                                    <p className="text-muted text-truncate mb-0">Last Update : <span className="fw-semibold text-body">10 min Ago</span></p>
                                  </div>
                                  <div className="flex-shrink-0 ms-2">
                                    <div className="badge bg-info-subtle text-info fs-10">New</div>
                                  </div>
                                </div>
                                <div className="d-flex mt-4">
                                  <div className="flex-grow-1">
                                    <div className="d-flex align-items-center gap-2">
                                      <div>
                                        <h5 className="fs-12 text-muted mb-0">Members :</h5>
                                      </div>
                                      <div className="avatar-group">
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-7.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-6.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <div className="avatar-title rounded-circle bg-light text-primary">
                                              E
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end card body */}
                            </div>
                            {/* end card */}
                          </div>
                          {/*end col*/}
                          <div className="col-xxl-3 col-sm-6">
                            <div className="card profile-project-card shadow-none profile-project-primary">
                              <div className="card-body p-4">
                                <div className="d-flex">
                                  <div className="flex-grow-1 text-muted overflow-hidden">
                                    <h5 className="fs-14 text-truncate"><a href="#" className="text-body">Chat App</a></h5>
                                    <p className="text-muted text-truncate mb-0">Last Update : <span className="fw-semibold text-body">8 hr Ago</span></p>
                                  </div>
                                  <div className="flex-shrink-0 ms-2">
                                    <div className="badge bg-warning-subtle text-warning fs-10">Inprogress</div>
                                  </div>
                                </div>
                                <div className="d-flex mt-4">
                                  <div className="flex-grow-1">
                                    <div className="d-flex align-items-center gap-2">
                                      <div>
                                        <h5 className="fs-12 text-muted mb-0">Members :</h5>
                                      </div>
                                      <div className="avatar-group">
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <div className="avatar-title rounded-circle bg-light text-primary">
                                              R
                                            </div>
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-3.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-8.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end card body */}
                            </div>
                            {/* end card */}
                          </div>
                          {/*end col*/}
                          <div className="col-xxl-3 col-sm-6">
                            <div className="card profile-project-card shadow-none profile-project-warning">
                              <div className="card-body p-4">
                                <div className="d-flex">
                                  <div className="flex-grow-1 text-muted overflow-hidden">
                                    <h5 className="fs-14 text-truncate"><a href="#" className="text-body">Project Update</a></h5>
                                    <p className="text-muted text-truncate mb-0">Last Update : <span className="fw-semibold text-body">48 min Ago</span></p>
                                  </div>
                                  <div className="flex-shrink-0 ms-2">
                                    <div className="badge bg-warning-subtle text-warning fs-10">Inprogress</div>
                                  </div>
                                </div>
                                <div className="d-flex mt-4">
                                  <div className="flex-grow-1">
                                    <div className="d-flex align-items-center gap-2">
                                      <div>
                                        <h5 className="fs-12 text-muted mb-0">Members :</h5>
                                      </div>
                                      <div className="avatar-group">
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-6.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-5.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-4.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end card body */}
                            </div>
                            {/* end card */}
                          </div>
                          {/*end col*/}
                          <div className="col-xxl-3 col-sm-6">
                            <div className="card profile-project-card shadow-none profile-project-success">
                              <div className="card-body p-4">
                                <div className="d-flex">
                                  <div className="flex-grow-1 text-muted overflow-hidden">
                                    <h5 className="fs-14 text-truncate"><a href="#" className="text-body">Client - Jennifer</a></h5>
                                    <p className="text-muted text-truncate mb-0">Last Update : <span className="fw-semibold text-body">30 min Ago</span></p>
                                  </div>
                                  <div className="flex-shrink-0 ms-2">
                                    <div className="badge bg-primary-subtle text-primary fs-10">Process</div>
                                  </div>
                                </div>
                                <div className="d-flex mt-4">
                                  <div className="flex-grow-1">
                                    <div className="d-flex align-items-center gap-2">
                                      <div>
                                        <h5 className="fs-12 text-muted mb-0"> Members :</h5>
                                      </div>
                                      <div className="avatar-group">
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-1.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end card body */}
                            </div>
                            {/* end card */}
                          </div>
                          {/*end col*/}
                          <div className="col-xxl-3 col-sm-6">
                            <div className="card profile-project-card shadow-none mb-xxl-0 profile-project-info">
                              <div className="card-body p-4">
                                <div className="d-flex">
                                  <div className="flex-grow-1 text-muted overflow-hidden">
                                    <h5 className="fs-14 text-truncate"><a href="#" className="text-body">Business Template - UI/UX design</a></h5>
                                    <p className="text-muted text-truncate mb-0">Last Update : <span className="fw-semibold text-body">7 month Ago</span></p>
                                  </div>
                                  <div className="flex-shrink-0 ms-2">
                                    <div className="badge bg-success-subtle text-success fs-10">Completed</div>
                                  </div>
                                </div>
                                <div className="d-flex mt-4">
                                  <div className="flex-grow-1">
                                    <div className="d-flex align-items-center gap-2">
                                      <div>
                                        <h5 className="fs-12 text-muted mb-0">Members :</h5>
                                      </div>
                                      <div className="avatar-group">
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-2.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-3.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-4.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <div className="avatar-title rounded-circle bg-primary">
                                              2+
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end card body */}
                            </div>
                            {/* end card */}
                          </div>
                          {/*end col*/}
                          <div className="col-xxl-3 col-sm-6">
                            <div className="card profile-project-card shadow-none mb-xxl-0  profile-project-success">
                              <div className="card-body p-4">
                                <div className="d-flex">
                                  <div className="flex-grow-1 text-muted overflow-hidden">
                                    <h5 className="fs-14 text-truncate"><a href="#" className="text-body">Update Project</a></h5>
                                    <p className="text-muted text-truncate mb-0">Last Update : <span className="fw-semibold text-body">1 month Ago</span></p>
                                  </div>
                                  <div className="flex-shrink-0 ms-2">
                                    <div className="badge bg-info-subtle text-info fs-10">New</div>
                                  </div>
                                </div>
                                <div className="d-flex mt-4">
                                  <div className="flex-grow-1">
                                    <div className="d-flex align-items-center gap-2">
                                      <div>
                                        <h5 className="fs-12 text-muted mb-0">Members :</h5>
                                      </div>
                                      <div className="avatar-group">
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-7.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <div className="avatar-title rounded-circle bg-light text-primary">
                                              A
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>{/* end card body */}
                            </div>{/* end card */}
                          </div>
                          {/*end col*/}
                          <div className="col-xxl-3 col-sm-6">
                            <div className="card profile-project-card shadow-none mb-sm-0  profile-project-danger">
                              <div className="card-body p-4">
                                <div className="d-flex">
                                  <div className="flex-grow-1 text-muted overflow-hidden">
                                    <h5 className="fs-14 text-truncate"><a href="#" className="text-body">Bank Management System</a></h5>
                                    <p className="text-muted text-truncate mb-0">Last Update : <span className="fw-semibold text-body">10 month Ago</span></p>
                                  </div>
                                  <div className="flex-shrink-0 ms-2">
                                    <div className="badge bg-success-subtle text-success fs-10">Completed</div>
                                  </div>
                                </div>
                                <div className="d-flex mt-4">
                                  <div className="flex-grow-1">
                                    <div className="d-flex align-items-center gap-2">
                                      <div>
                                        <h5 className="fs-12 text-muted mb-0">Members :</h5>
                                      </div>
                                      <div className="avatar-group">
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-7.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-6.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-5.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <div className="avatar-title rounded-circle bg-primary">
                                              2+
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>{/* end card body */}
                            </div>{/* end card */}
                          </div>
                          {/*end col*/}
                          <div className="col-xxl-3 col-sm-6">
                            <div className="card profile-project-card shadow-none mb-0  profile-project-primary">
                              <div className="card-body p-4">
                                <div className="d-flex">
                                  <div className="flex-grow-1 text-muted overflow-hidden">
                                    <h5 className="fs-14 text-truncate"><a href="#" className="text-body">PSD to HTML Convert</a></h5>
                                    <p className="text-muted text-truncate mb-0">Last Update : <span className="fw-semibold text-body">29 min Ago</span></p>
                                  </div>
                                  <div className="flex-shrink-0 ms-2">
                                    <div className="badge bg-info-subtle text-info fs-10">New</div>
                                  </div>
                                </div>
                                <div className="d-flex mt-4">
                                  <div className="flex-grow-1">
                                    <div className="d-flex align-items-center gap-2">
                                      <div>
                                        <h5 className="fs-12 text-muted mb-0">Members :</h5>
                                      </div>
                                      <div className="avatar-group">
                                        <div className="avatar-group-item">
                                          <div className="avatar-xs">
                                            <img src="assets/images/users/avatar-7.jpg" alt className="rounded-circle img-fluid" />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>{/* end card body */}
                            </div>{/* end card */}
                          </div>
                          {/*end col*/}
                          <div className="col-lg-12">
                            <div className="mt-4">
                              <ul className="pagination pagination-separated justify-content-center mb-0">
                                <li className="page-item disabled">
                                  <a href="javascript:void(0);" className="page-link"><i className="mdi mdi-chevron-left" /></a>
                                </li>
                                <li className="page-item active">
                                  <a href="javascript:void(0);" className="page-link">1</a>
                                </li>
                                <li className="page-item">
                                  <a href="javascript:void(0);" className="page-link">2</a>
                                </li>
                                <li className="page-item">
                                  <a href="javascript:void(0);" className="page-link">3</a>
                                </li>
                                <li className="page-item">
                                  <a href="javascript:void(0);" className="page-link">4</a>
                                </li>
                                <li className="page-item">
                                  <a href="javascript:void(0);" className="page-link">5</a>
                                </li>
                                <li className="page-item">
                                  <a href="javascript:void(0);" className="page-link"><i className="mdi mdi-chevron-right" /></a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        {/*end row*/}
                      </div>
                      {/*end card-body*/}
                    </div>
                    {/*end card*/}
                  </div>
                  {/*end tab-pane*/}
                  <div className="tab-pane fade" id="documents" role="tabpanel">
                    <div className="card">
                      <div className="card-body">
                        <div className="d-flex align-items-center mb-4">
                          <h5 className="card-title flex-grow-1 mb-0">Documents</h5>
                          <div className="flex-shrink-0">
                            <input className="form-control d-none" type="file" id="formFile" />
                            <label htmlFor="formFile" className="btn btn-danger"><i className="ri-upload-2-fill me-1 align-bottom" /> Upload File</label>
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="table-responsive">
                              <table className="table table-borderless align-middle mb-0">
                                <thead className="table-light">
                                  <tr>
                                    <th scope="col">File Name</th>
                                    <th scope="col">Type</th>
                                    <th scope="col">Size</th>
                                    <th scope="col">Upload Date</th>
                                    <th scope="col">Action</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td>
                                      <div className="d-flex align-items-center">
                                        <div className="avatar-sm">
                                          <div className="avatar-title bg-primary-subtle text-primary rounded fs-20">
                                            <i className="ri-file-zip-fill" />
                                          </div>
                                        </div>
                                        <div className="ms-3 flex-grow-1">
                                          <h6 className="fs-15 mb-0"><a href="javascript:void(0)">Artboard-documents.zip</a>
                                          </h6>
                                        </div>
                                      </div>
                                    </td>
                                    <td>Zip File</td>
                                    <td>4.57 MB</td>
                                    <td>12 Dec 2021</td>
                                    <td>
                                      <div className="dropdown">
                                        <a href="javascript:void(0);" className="btn btn-light btn-icon" id="dropdownMenuLink15" data-bs-toggle="dropdown" aria-expanded="true">
                                          <i className="ri-equalizer-fill" />
                                        </a>
                                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuLink15">
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-eye-fill me-2 align-middle text-muted" />View</a></li>
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-download-2-fill me-2 align-middle text-muted" />Download</a></li>
                                          <li className="dropdown-divider" />
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-delete-bin-5-line me-2 align-middle text-muted" />Delete</a></li>
                                        </ul>
                                      </div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td>
                                      <div className="d-flex align-items-center">
                                        <div className="avatar-sm">
                                          <div className="avatar-title bg-danger-subtle text-danger rounded fs-20">
                                            <i className="ri-file-pdf-fill" />
                                          </div>
                                        </div>
                                        <div className="ms-3 flex-grow-1">
                                          <h6 className="fs-15 mb-0"><a href="javascript:void(0);">Bank Management System</a></h6>
                                        </div>
                                      </div>
                                    </td>
                                    <td>PDF File</td>
                                    <td>8.89 MB</td>
                                    <td>24 Nov 2021</td>
                                    <td>
                                      <div className="dropdown">
                                        <a href="javascript:void(0);" className="btn btn-light btn-icon" id="dropdownMenuLink3" data-bs-toggle="dropdown" aria-expanded="true">
                                          <i className="ri-equalizer-fill" />
                                        </a>
                                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuLink3">
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-eye-fill me-2 align-middle text-muted" />View</a></li>
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-download-2-fill me-2 align-middle text-muted" />Download</a></li>
                                          <li className="dropdown-divider" />
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-delete-bin-5-line me-2 align-middle text-muted" />Delete</a></li>
                                        </ul>
                                      </div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td>
                                      <div className="d-flex align-items-center">
                                        <div className="avatar-sm">
                                          <div className="avatar-title bg-secondary-subtle text-secondary rounded fs-20">
                                            <i className="ri-video-line" />
                                          </div>
                                        </div>
                                        <div className="ms-3 flex-grow-1">
                                          <h6 className="fs-15 mb-0"><a href="javascript:void(0);">Tour-video.mp4</a></h6>
                                        </div>
                                      </div>
                                    </td>
                                    <td>MP4 File</td>
                                    <td>14.62 MB</td>
                                    <td>19 Nov 2021</td>
                                    <td>
                                      <div className="dropdown">
                                        <a href="javascript:void(0);" className="btn btn-light btn-icon" id="dropdownMenuLink4" data-bs-toggle="dropdown" aria-expanded="true">
                                          <i className="ri-equalizer-fill" />
                                        </a>
                                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuLink4">
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-eye-fill me-2 align-middle text-muted" />View</a></li>
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-download-2-fill me-2 align-middle text-muted" />Download</a></li>
                                          <li className="dropdown-divider" />
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-delete-bin-5-line me-2 align-middle text-muted" />Delete</a></li>
                                        </ul>
                                      </div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td>
                                      <div className="d-flex align-items-center">
                                        <div className="avatar-sm">
                                          <div className="avatar-title bg-success-subtle text-success rounded fs-20">
                                            <i className="ri-file-excel-fill" />
                                          </div>
                                        </div>
                                        <div className="ms-3 flex-grow-1">
                                          <h6 className="fs-15 mb-0"><a href="javascript:void(0);">Account-statement.xsl</a></h6>
                                        </div>
                                      </div>
                                    </td>
                                    <td>XSL File</td>
                                    <td>2.38 KB</td>
                                    <td>14 Nov 2021</td>
                                    <td>
                                      <div className="dropdown">
                                        <a href="javascript:void(0);" className="btn btn-light btn-icon" id="dropdownMenuLink5" data-bs-toggle="dropdown" aria-expanded="true">
                                          <i className="ri-equalizer-fill" />
                                        </a>
                                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuLink5">
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-eye-fill me-2 align-middle text-muted" />View</a></li>
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-download-2-fill me-2 align-middle text-muted" />Download</a></li>
                                          <li className="dropdown-divider" />
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-delete-bin-5-line me-2 align-middle text-muted" />Delete</a></li>
                                        </ul>
                                      </div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td>
                                      <div className="d-flex align-items-center">
                                        <div className="avatar-sm">
                                          <div className="avatar-title bg-info-subtle text-info rounded fs-20">
                                            <i className="ri-folder-line" />
                                          </div>
                                        </div>
                                        <div className="ms-3 flex-grow-1">
                                          <h6 className="fs-15 mb-0"><a href="javascript:void(0);">Project Screenshots Collection</a></h6>
                                        </div>
                                      </div>
                                    </td>
                                    <td>Folder File</td>
                                    <td>87.24 MB</td>
                                    <td>08 Nov 2021</td>
                                    <td>
                                      <div className="dropdown">
                                        <a href="javascript:void(0);" className="btn btn-light btn-icon" id="dropdownMenuLink6" data-bs-toggle="dropdown" aria-expanded="true">
                                          <i className="ri-equalizer-fill" />
                                        </a>
                                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuLink6">
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-eye-fill me-2 align-middle" />View</a></li>
                                          <li>
                                            <a className="dropdown-item" href="javascript:void(0);"><i className="ri-download-2-fill me-2 align-middle" />Download</a>
                                          </li>
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-delete-bin-5-line me-2 align-middle" />Delete</a></li>
                                        </ul>
                                      </div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td>
                                      <div className="d-flex align-items-center">
                                        <div className="avatar-sm">
                                          <div className="avatar-title bg-danger-subtle text-danger rounded fs-20">
                                            <i className="ri-image-2-fill" />
                                          </div>
                                        </div>
                                        <div className="ms-3 flex-grow-1">
                                          <h6 className="fs-15 mb-0">
                                            <a href="javascript:void(0);">Velzon-logo.png</a>
                                          </h6>
                                        </div>
                                      </div>
                                    </td>
                                    <td>PNG File</td>
                                    <td>879 KB</td>
                                    <td>02 Nov 2021</td>
                                    <td>
                                      <div className="dropdown">
                                        <a href="javascript:void(0);" className="btn btn-light btn-icon" id="dropdownMenuLink7" data-bs-toggle="dropdown" aria-expanded="true">
                                          <i className="ri-equalizer-fill" />
                                        </a>
                                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuLink7">
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-eye-fill me-2 align-middle" />View</a></li>
                                          <li><a className="dropdown-item" href="javascript:void(0);"><i className="ri-download-2-fill me-2 align-middle" />Download</a></li>
                                          <li>
                                            <a className="dropdown-item" href="javascript:void(0);"><i className="ri-delete-bin-5-line me-2 align-middle" />Delete</a>
                                          </li>
                                        </ul>
                                      </div>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <div className="text-center mt-3">
                              <a href="javascript:void(0);" className="text-success"><i className="mdi mdi-loading mdi-spin fs-20 align-middle me-2" /> Load more </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/*end tab-pane*/}
                </div>
                {/*end tab-content*/}
              </div>
            </div>
            {/*end col*/}
          </div>
          {/*end row*/}
        </div>{/* container-fluid */}
      </div>{/* End Page-content */}
      <footer className="footer">
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-6">
              © Velzon.
            </div>
            <div className="col-sm-6">
              <div className="text-sm-end d-none d-sm-block">
                Design &amp; Develop by Themesbrand
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>{/* end main content*/}
  </div>
  {/* END layout-wrapper */}
  {/*start back-to-top*/}
  <button onclick="topFunction()" className="btn btn-danger btn-icon" id="back-to-top">
    <i className="ri-arrow-up-line" />
  </button>
  {/*end back-to-top*/}
  {/*preloader*/}
  <div id="preloader">
    <div id="status">
      <div className="spinner-border text-primary avatar-sm" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  </div>
  <div className="customizer-setting d-none d-md-block">
    <div className="btn-info rounded-pill shadow-lg btn btn-icon btn-lg p-2" data-bs-toggle="offcanvas" data-bs-target="#theme-settings-offcanvas" aria-controls="theme-settings-offcanvas">
      <i className="mdi mdi-spin mdi-cog-outline fs-22" />
    </div>
  </div>
  {/* Theme Settings */}
  <div className="offcanvas offcanvas-end border-0" tabIndex={-1} id="theme-settings-offcanvas">
    <div className="d-flex align-items-center bg-primary bg-gradient p-3 offcanvas-header">
      <h5 className="m-0 me-2 text-white">Theme Customizer</h5>
      <button type="button" className="btn-close btn-close-white ms-auto" id="customizerclose-btn" data-bs-dismiss="offcanvas" aria-label="Close" />
    </div>
    <div className="offcanvas-body p-0">
      <div data-simplebar className="h-100">
        <div className="p-4">
          <h6 className="mb-0 fw-semibold text-uppercase">Layout</h6>
          <p className="text-muted">Choose your layout</p>
          <div className="row gy-3">
            <div className="col-4">
              <div className="form-check card-radio">
                <input id="customizer-layout01" name="data-layout" type="radio" defaultValue="vertical" className="form-check-input" />
                <label className="form-check-label p-0 avatar-md w-100" htmlFor="customizer-layout01">
                  <span className="d-flex gap-1 h-100">
                    <span className="flex-shrink-0">
                      <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                        <span className="d-block p-1 px-2 bg-primary-subtle rounded mb-2" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                      </span>
                    </span>
                    <span className="flex-grow-1">
                      <span className="d-flex h-100 flex-column">
                        <span className="bg-light d-block p-1" />
                        <span className="bg-light d-block p-1 mt-auto" />
                      </span>
                    </span>
                  </span>
                </label>
              </div>
              <h5 className="fs-13 text-center mt-2">Vertical</h5>
            </div>
            <div className="col-4">
              <div className="form-check card-radio">
                <input id="customizer-layout02" name="data-layout" type="radio" defaultValue="horizontal" className="form-check-input" />
                <label className="form-check-label p-0 avatar-md w-100" htmlFor="customizer-layout02">
                  <span className="d-flex h-100 flex-column gap-1">
                    <span className="bg-light d-flex p-1 gap-1 align-items-center">
                      <span className="d-block p-1 bg-primary-subtle rounded me-1" />
                      <span className="d-block p-1 pb-0 px-2 bg-primary-subtle ms-auto" />
                      <span className="d-block p-1 pb-0 px-2 bg-primary-subtle" />
                    </span>
                    <span className="bg-light d-block p-1" />
                    <span className="bg-light d-block p-1 mt-auto" />
                  </span>
                </label>
              </div>
              <h5 className="fs-13 text-center mt-2">Horizontal</h5>
            </div>
            <div className="col-4">
              <div className="form-check card-radio">
                <input id="customizer-layout03" name="data-layout" type="radio" defaultValue="twocolumn" className="form-check-input" />
                <label className="form-check-label p-0 avatar-md w-100" htmlFor="customizer-layout03">
                  <span className="d-flex gap-1 h-100">
                    <span className="flex-shrink-0">
                      <span className="bg-light d-flex h-100 flex-column gap-1">
                        <span className="d-block p-1 bg-primary-subtle mb-2" />
                        <span className="d-block p-1 pb-0 bg-primary-subtle" />
                        <span className="d-block p-1 pb-0 bg-primary-subtle" />
                        <span className="d-block p-1 pb-0 bg-primary-subtle" />
                      </span>
                    </span>
                    <span className="flex-shrink-0">
                      <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                      </span>
                    </span>
                    <span className="flex-grow-1">
                      <span className="d-flex h-100 flex-column">
                        <span className="bg-light d-block p-1" />
                        <span className="bg-light d-block p-1 mt-auto" />
                      </span>
                    </span>
                  </span>
                </label>
              </div>
              <h5 className="fs-13 text-center mt-2">Two Column</h5>
            </div>
            {/* end col */}
            <div className="col-4">
              <div className="form-check card-radio">
                <input id="customizer-layout04" name="data-layout" type="radio" defaultValue="semibox" className="form-check-input" />
                <label className="form-check-label p-0 avatar-md w-100" htmlFor="customizer-layout04">
                  <span className="d-flex gap-1 h-100">
                    <span className="flex-shrink-0 p-1">
                      <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                        <span className="d-block p-1 px-2 bg-primary-subtle rounded mb-2" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                      </span>
                    </span>
                    <span className="flex-grow-1">
                      <span className="d-flex h-100 flex-column pt-1 pe-2">
                        <span className="bg-light d-block p-1" />
                        <span className="bg-light d-block p-1 mt-auto" />
                      </span>
                    </span>
                  </span>
                </label>
              </div>
              <h5 className="fs-13 text-center mt-2">Semi Box</h5>
            </div>
            {/* end col */}
          </div>
          <h6 className="mt-4 mb-0 fw-semibold text-uppercase">Color Scheme</h6>
          <p className="text-muted">Choose Light or Dark Scheme.</p>
          <div className="colorscheme-cardradio">
            <div className="row">
              <div className="col-4">
                <div className="form-check card-radio">
                  <input className="form-check-input" type="radio" name="data-bs-theme" id="layout-mode-light" defaultValue="light" />
                  <label className="form-check-label p-0 avatar-md w-100" htmlFor="layout-mode-light">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                          <span className="d-block p-1 px-2 bg-primary-subtle rounded mb-2" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Light</h5>
              </div>
              <div className="col-4">
                <div className="form-check card-radio dark">
                  <input className="form-check-input" type="radio" name="data-bs-theme" id="layout-mode-dark" defaultValue="dark" />
                  <label className="form-check-label p-0 avatar-md w-100 bg-dark" htmlFor="layout-mode-dark">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-white bg-opacity-10 d-flex h-100 flex-column gap-1 p-1">
                          <span className="d-block p-1 px-2 bg-white bg-opacity-10 rounded mb-2" />
                          <span className="d-block p-1 px-2 pb-0 bg-white bg-opacity-10" />
                          <span className="d-block p-1 px-2 pb-0 bg-white bg-opacity-10" />
                          <span className="d-block p-1 px-2 pb-0 bg-white bg-opacity-10" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-white bg-opacity-10 d-block p-1" />
                          <span className="bg-white bg-opacity-10 d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Dark</h5>
              </div>
            </div>
          </div>
          <div id="sidebar-visibility">
            <h6 className="mt-4 mb-0 fw-semibold text-uppercase">Sidebar Visibility</h6>
            <p className="text-muted">Choose show or Hidden sidebar.</p>
            <div className="row">
              <div className="col-4">
                <div className="form-check card-radio">
                  <input className="form-check-input" type="radio" name="data-sidebar-visibility" id="sidebar-visibility-show" defaultValue="show" />
                  <label className="form-check-label p-0 avatar-md w-100" htmlFor="sidebar-visibility-show">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-shrink-0 p-1">
                        <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                          <span className="d-block p-1 px-2 bg-primary-subtle rounded mb-2" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column pt-1 pe-2">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Show</h5>
              </div>
              <div className="col-4">
                <div className="form-check card-radio">
                  <input className="form-check-input" type="radio" name="data-sidebar-visibility" id="sidebar-visibility-hidden" defaultValue="hidden" />
                  <label className="form-check-label p-0 avatar-md w-100 px-2" htmlFor="sidebar-visibility-hidden">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column pt-1 px-2">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Hidden</h5>
              </div>
            </div>
          </div>
          <div id="layout-width">
            <h6 className="mt-4 mb-0 fw-semibold text-uppercase">Layout Width</h6>
            <p className="text-muted">Choose Fluid or Boxed layout.</p>
            <div className="row">
              <div className="col-4">
                <div className="form-check card-radio">
                  <input className="form-check-input" type="radio" name="data-layout-width" id="layout-width-fluid" defaultValue="fluid" />
                  <label className="form-check-label p-0 avatar-md w-100" htmlFor="layout-width-fluid">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                          <span className="d-block p-1 px-2 bg-primary-subtle rounded mb-2" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Fluid</h5>
              </div>
              <div className="col-4">
                <div className="form-check card-radio">
                  <input className="form-check-input" type="radio" name="data-layout-width" id="layout-width-boxed" defaultValue="boxed" />
                  <label className="form-check-label p-0 avatar-md w-100 px-2" htmlFor="layout-width-boxed">
                    <span className="d-flex gap-1 h-100 border-start border-end">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                          <span className="d-block p-1 px-2 bg-primary-subtle rounded mb-2" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Boxed</h5>
              </div>
            </div>
          </div>
          <div id="layout-position">
            <h6 className="mt-4 mb-0 fw-semibold text-uppercase">Layout Position</h6>
            <p className="text-muted">Choose Fixed or Scrollable Layout Position.</p>
            <div className="btn-group radio" role="group">
              <input type="radio" className="btn-check" name="data-layout-position" id="layout-position-fixed" defaultValue="fixed" />
              <label className="btn btn-light w-sm" htmlFor="layout-position-fixed">Fixed</label>
              <input type="radio" className="btn-check" name="data-layout-position" id="layout-position-scrollable" defaultValue="scrollable" />
              <label className="btn btn-light w-sm ms-0" htmlFor="layout-position-scrollable">Scrollable</label>
            </div>
          </div>
          <h6 className="mt-4 mb-0 fw-semibold text-uppercase">Topbar Color</h6>
          <p className="text-muted">Choose Light or Dark Topbar Color.</p>
          <div className="row">
            <div className="col-4">
              <div className="form-check card-radio">
                <input className="form-check-input" type="radio" name="data-topbar" id="topbar-color-light" defaultValue="light" />
                <label className="form-check-label p-0 avatar-md w-100" htmlFor="topbar-color-light">
                  <span className="d-flex gap-1 h-100">
                    <span className="flex-shrink-0">
                      <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                        <span className="d-block p-1 px-2 bg-primary-subtle rounded mb-2" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                      </span>
                    </span>
                    <span className="flex-grow-1">
                      <span className="d-flex h-100 flex-column">
                        <span className="bg-light d-block p-1" />
                        <span className="bg-light d-block p-1 mt-auto" />
                      </span>
                    </span>
                  </span>
                </label>
              </div>
              <h5 className="fs-13 text-center mt-2">Light</h5>
            </div>
            <div className="col-4">
              <div className="form-check card-radio">
                <input className="form-check-input" type="radio" name="data-topbar" id="topbar-color-dark" defaultValue="dark" />
                <label className="form-check-label p-0 avatar-md w-100" htmlFor="topbar-color-dark">
                  <span className="d-flex gap-1 h-100">
                    <span className="flex-shrink-0">
                      <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                        <span className="d-block p-1 px-2 bg-primary-subtle rounded mb-2" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                      </span>
                    </span>
                    <span className="flex-grow-1">
                      <span className="d-flex h-100 flex-column">
                        <span className="bg-primary d-block p-1" />
                        <span className="bg-light d-block p-1 mt-auto" />
                      </span>
                    </span>
                  </span>
                </label>
              </div>
              <h5 className="fs-13 text-center mt-2">Dark</h5>
            </div>
          </div>
          <div id="sidebar-size">
            <h6 className="mt-4 mb-0 fw-semibold text-uppercase">Sidebar Size</h6>
            <p className="text-muted">Choose a size of Sidebar.</p>
            <div className="row">
              <div className="col-4">
                <div className="form-check sidebar-setting card-radio">
                  <input className="form-check-input" type="radio" name="data-sidebar-size" id="sidebar-size-default" defaultValue="lg" />
                  <label className="form-check-label p-0 avatar-md w-100" htmlFor="sidebar-size-default">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                          <span className="d-block p-1 px-2 bg-primary-subtle rounded mb-2" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Default</h5>
              </div>
              <div className="col-4">
                <div className="form-check sidebar-setting card-radio">
                  <input className="form-check-input" type="radio" name="data-sidebar-size" id="sidebar-size-compact" defaultValue="md" />
                  <label className="form-check-label p-0 avatar-md w-100" htmlFor="sidebar-size-compact">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                          <span className="d-block p-1 bg-primary-subtle rounded mb-2" />
                          <span className="d-block p-1 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 pb-0 bg-primary-subtle" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Compact</h5>
              </div>
              <div className="col-4">
                <div className="form-check sidebar-setting card-radio">
                  <input className="form-check-input" type="radio" name="data-sidebar-size" id="sidebar-size-small" defaultValue="sm" />
                  <label className="form-check-label p-0 avatar-md w-100" htmlFor="sidebar-size-small">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 flex-column gap-1">
                          <span className="d-block p-1 bg-primary-subtle mb-2" />
                          <span className="d-block p-1 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 pb-0 bg-primary-subtle" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Small (Icon View)</h5>
              </div>
              <div className="col-4">
                <div className="form-check sidebar-setting card-radio">
                  <input className="form-check-input" type="radio" name="data-sidebar-size" id="sidebar-size-small-hover" defaultValue="sm-hover" />
                  <label className="form-check-label p-0 avatar-md w-100" htmlFor="sidebar-size-small-hover">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 flex-column gap-1">
                          <span className="d-block p-1 bg-primary-subtle mb-2" />
                          <span className="d-block p-1 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 pb-0 bg-primary-subtle" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Small Hover View</h5>
              </div>
            </div>
          </div>
          <div id="sidebar-view">
            <h6 className="mt-4 mb-0 fw-semibold text-uppercase">Sidebar View</h6>
            <p className="text-muted">Choose Default or Detached Sidebar view.</p>
            <div className="row">
              <div className="col-4">
                <div className="form-check sidebar-setting card-radio">
                  <input className="form-check-input" type="radio" name="data-layout-style" id="sidebar-view-default" defaultValue="default" />
                  <label className="form-check-label p-0 avatar-md w-100" htmlFor="sidebar-view-default">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                          <span className="d-block p-1 px-2 bg-primary-subtle rounded mb-2" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Default</h5>
              </div>
              <div className="col-4">
                <div className="form-check sidebar-setting card-radio">
                  <input className="form-check-input" type="radio" name="data-layout-style" id="sidebar-view-detached" defaultValue="detached" />
                  <label className="form-check-label p-0 avatar-md w-100" htmlFor="sidebar-view-detached">
                    <span className="d-flex h-100 flex-column">
                      <span className="bg-light d-flex p-1 gap-1 align-items-center px-2">
                        <span className="d-block p-1 bg-primary-subtle rounded me-1" />
                        <span className="d-block p-1 pb-0 px-2 bg-primary-subtle ms-auto" />
                        <span className="d-block p-1 pb-0 px-2 bg-primary-subtle" />
                      </span>
                      <span className="d-flex gap-1 h-100 p-1 px-2">
                        <span className="flex-shrink-0">
                          <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                            <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                            <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                            <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          </span>
                        </span>
                      </span>
                      <span className="bg-light d-block p-1 mt-auto px-2" />
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Detached</h5>
              </div>
            </div>
          </div>
          <div id="sidebar-color">
            <h6 className="mt-4 mb-0 fw-semibold text-uppercase">Sidebar Color</h6>
            <p className="text-muted">Choose a color of Sidebar.</p>
            <div className="row">
              <div className="col-4">
                <div className="form-check sidebar-setting card-radio" data-bs-toggle="collapse" data-bs-target="#collapseBgGradient.show">
                  <input className="form-check-input" type="radio" name="data-sidebar" id="sidebar-color-light" defaultValue="light" />
                  <label className="form-check-label p-0 avatar-md w-100" htmlFor="sidebar-color-light">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-white border-end d-flex h-100 flex-column gap-1 p-1">
                          <span className="d-block p-1 px-2 bg-primary-subtle rounded mb-2" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Light</h5>
              </div>
              <div className="col-4">
                <div className="form-check sidebar-setting card-radio" data-bs-toggle="collapse" data-bs-target="#collapseBgGradient.show">
                  <input className="form-check-input" type="radio" name="data-sidebar" id="sidebar-color-dark" defaultValue="dark" />
                  <label className="form-check-label p-0 avatar-md w-100" htmlFor="sidebar-color-dark">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-primary d-flex h-100 flex-column gap-1 p-1">
                          <span className="d-block p-1 px-2 bg-white bg-opacity-10 rounded mb-2" />
                          <span className="d-block p-1 px-2 pb-0 bg-white bg-opacity-10" />
                          <span className="d-block p-1 px-2 pb-0 bg-white bg-opacity-10" />
                          <span className="d-block p-1 px-2 pb-0 bg-white bg-opacity-10" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Dark</h5>
              </div>
              <div className="col-4">
                <button className="btn btn-link avatar-md w-100 p-0 overflow-hidden border collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseBgGradient" aria-expanded="false" aria-controls="collapseBgGradient">
                  <span className="d-flex gap-1 h-100">
                    <span className="flex-shrink-0">
                      <span className="bg-vertical-gradient d-flex h-100 flex-column gap-1 p-1">
                        <span className="d-block p-1 px-2 bg-white bg-opacity-10 rounded mb-2" />
                        <span className="d-block p-1 px-2 pb-0 bg-white bg-opacity-10" />
                        <span className="d-block p-1 px-2 pb-0 bg-white bg-opacity-10" />
                        <span className="d-block p-1 px-2 pb-0 bg-white bg-opacity-10" />
                      </span>
                    </span>
                    <span className="flex-grow-1">
                      <span className="d-flex h-100 flex-column">
                        <span className="bg-light d-block p-1" />
                        <span className="bg-light d-block p-1 mt-auto" />
                      </span>
                    </span>
                  </span>
                </button>
                <h5 className="fs-13 text-center mt-2">Gradient</h5>
              </div>
            </div>
            {/* end row */}
            <div className="collapse" id="collapseBgGradient">
              <div className="d-flex gap-2 flex-wrap img-switch p-2 px-3 bg-light rounded">
                <div className="form-check sidebar-setting card-radio">
                  <input className="form-check-input" type="radio" name="data-sidebar" id="sidebar-color-gradient" defaultValue="gradient" />
                  <label className="form-check-label p-0 avatar-xs rounded-circle" htmlFor="sidebar-color-gradient">
                    <span className="avatar-title rounded-circle bg-vertical-gradient" />
                  </label>
                </div>
                <div className="form-check sidebar-setting card-radio">
                  <input className="form-check-input" type="radio" name="data-sidebar" id="sidebar-color-gradient-2" defaultValue="gradient-2" />
                  <label className="form-check-label p-0 avatar-xs rounded-circle" htmlFor="sidebar-color-gradient-2">
                    <span className="avatar-title rounded-circle bg-vertical-gradient-2" />
                  </label>
                </div>
                <div className="form-check sidebar-setting card-radio">
                  <input className="form-check-input" type="radio" name="data-sidebar" id="sidebar-color-gradient-3" defaultValue="gradient-3" />
                  <label className="form-check-label p-0 avatar-xs rounded-circle" htmlFor="sidebar-color-gradient-3">
                    <span className="avatar-title rounded-circle bg-vertical-gradient-3" />
                  </label>
                </div>
                <div className="form-check sidebar-setting card-radio">
                  <input className="form-check-input" type="radio" name="data-sidebar" id="sidebar-color-gradient-4" defaultValue="gradient-4" />
                  <label className="form-check-label p-0 avatar-xs rounded-circle" htmlFor="sidebar-color-gradient-4">
                    <span className="avatar-title rounded-circle bg-vertical-gradient-4" />
                  </label>
                </div>
              </div>
            </div>
          </div>
          <div id="sidebar-img">
            <h6 className="mt-4 mb-0 fw-semibold text-uppercase">Sidebar Images</h6>
            <p className="text-muted">Choose a image of Sidebar.</p>
            <div className="d-flex gap-2 flex-wrap img-switch">
              <div className="form-check sidebar-setting card-radio">
                <input className="form-check-input" type="radio" name="data-sidebar-image" id="sidebarimg-none" defaultValue="none" />
                <label className="form-check-label p-0 avatar-sm h-auto" htmlFor="sidebarimg-none">
                  <span className="avatar-md w-auto bg-light d-flex align-items-center justify-content-center">
                    <i className="ri-close-fill fs-20" />
                  </span>
                </label>
              </div>
              <div className="form-check sidebar-setting card-radio">
                <input className="form-check-input" type="radio" name="data-sidebar-image" id="sidebarimg-01" defaultValue="img-1" />
                <label className="form-check-label p-0 avatar-sm h-auto" htmlFor="sidebarimg-01">
                  <img src="assets/images/sidebar/img-1.jpg" alt className="avatar-md w-auto object-fit-cover" />
                </label>
              </div>
              <div className="form-check sidebar-setting card-radio">
                <input className="form-check-input" type="radio" name="data-sidebar-image" id="sidebarimg-02" defaultValue="img-2" />
                <label className="form-check-label p-0 avatar-sm h-auto" htmlFor="sidebarimg-02">
                  <img src="assets/images/sidebar/img-2.jpg" alt className="avatar-md w-auto object-fit-cover" />
                </label>
              </div>
              <div className="form-check sidebar-setting card-radio">
                <input className="form-check-input" type="radio" name="data-sidebar-image" id="sidebarimg-03" defaultValue="img-3" />
                <label className="form-check-label p-0 avatar-sm h-auto" htmlFor="sidebarimg-03">
                  <img src="assets/images/sidebar/img-3.jpg" alt className="avatar-md w-auto object-fit-cover" />
                </label>
              </div>
              <div className="form-check sidebar-setting card-radio">
                <input className="form-check-input" type="radio" name="data-sidebar-image" id="sidebarimg-04" defaultValue="img-4" />
                <label className="form-check-label p-0 avatar-sm h-auto" htmlFor="sidebarimg-04">
                  <img src="assets/images/sidebar/img-4.jpg" alt className="avatar-md w-auto object-fit-cover" />
                </label>
              </div>
            </div>
          </div>
          <div id="preloader-menu">
            <h6 className="mt-4 mb-0 fw-semibold text-uppercase">Preloader</h6>
            <p className="text-muted">Choose a preloader.</p>
            <div className="row">
              <div className="col-4">
                <div className="form-check sidebar-setting card-radio">
                  <input className="form-check-input" type="radio" name="data-preloader" id="preloader-view-custom" defaultValue="enable" />
                  <label className="form-check-label p-0 avatar-md w-100" htmlFor="preloader-view-custom">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                          <span className="d-block p-1 px-2 bg-primary-subtle rounded mb-2" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                    {/* <div id="preloader"> */}
                    <div id="status" className="d-flex align-items-center justify-content-center">
                      <div className="spinner-border text-primary avatar-xxs m-auto" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </div>
                    {/* </div> */}
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Enable</h5>
              </div>
              <div className="col-4">
                <div className="form-check sidebar-setting card-radio">
                  <input className="form-check-input" type="radio" name="data-preloader" id="preloader-view-none" defaultValue="disable" />
                  <label className="form-check-label p-0 avatar-md w-100" htmlFor="preloader-view-none">
                    <span className="d-flex gap-1 h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 flex-column gap-1 p-1">
                          <span className="d-block p-1 px-2 bg-primary-subtle rounded mb-2" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                          <span className="d-block p-1 px-2 pb-0 bg-primary-subtle" />
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1" />
                          <span className="bg-light d-block p-1 mt-auto" />
                        </span>
                      </span>
                    </span>
                  </label>
                </div>
                <h5 className="fs-13 text-center mt-2">Disable</h5>
              </div>
            </div>
          </div>
          {/* end preloader-menu */}
        </div>
      </div>
    </div>
    <div className="offcanvas-footer border-top p-3 text-center">
      <div className="row">
        <div className="col-6">
          <button type="button" className="btn btn-light w-100" id="reset-layout">Reset</button>
        </div>
        <div className="col-6">
          <a href="https://1.envato.market/velzon-admin" target="_blank" className="btn btn-primary w-100">Buy Now</a>
        </div>
      </div>
    </div>
  </div>
  {/* JAVASCRIPT */}
  {/* swiper js */}
  {/* profile init js */}
  {/* App js */}
</div>

    </>
  );
}

export default Profile;
