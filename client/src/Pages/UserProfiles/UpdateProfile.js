import React from "react";

function Profile() {
  return (
    <>
     <div>
   
  {/* Begin page */}
  <div id="layout-wrapper">
   
    {/* removeNotificationModal */}
    
 
    <div className="vertical-overlay" />
    {/* ============================================================== */}
    {/* Start right Content here */}
    {/* ============================================================== */}
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid">
          <div className="position-relative mx-n4 mt-n4">
            <div className="profile-wid-bg profile-setting-img">
              <img src="assets/images/profile-bg.jpg" className="profile-wid-img" alt />
              <div className="overlay-content">
                <div className="text-end p-3">
                  <div className="p-0 ms-auto rounded-circle profile-photo-edit">
                    <input id="profile-foreground-img-file-input" type="file" className="profile-foreground-img-file-input" />
                    <label htmlFor="profile-foreground-img-file-input" className="profile-photo-edit btn btn-light">
                      <i className="ri-image-edit-line align-bottom me-1" /> Change Cover
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xxl-3">
              <div className="card mt-n5">
                <div className="card-body p-4">
                  <div className="text-center">
                    <div className="profile-user position-relative d-inline-block mx-auto  mb-4">
                      <img src="assets/images/users/avatar-1.jpg" className="rounded-circle avatar-xl img-thumbnail user-profile-image" alt="user-profile-image" />
                      <div className="avatar-xs p-0 rounded-circle profile-photo-edit">
                        <input id="profile-img-file-input" type="file" className="profile-img-file-input" />
                        <label htmlFor="profile-img-file-input" className="profile-photo-edit avatar-xs">
                          <span className="avatar-title rounded-circle bg-light text-body">
                            <i className="ri-camera-fill" />
                          </span>
                        </label>
                      </div>
                    </div>
                    <h5 className="fs-16 mb-1">Anna Adame</h5>
                    <p className="text-muted mb-0">Lead Designer / Developer</p>
                  </div>
                </div>
              </div>
              {/*end card*/}
              <div className="card">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-5">
                    <div className="flex-grow-1">
                      <h5 className="card-title mb-0">Complete Your Profile</h5>
                    </div>
                    <div className="flex-shrink-0">
                      <a href="javascript:void(0);" className="badge bg-light text-primary fs-12"><i className="ri-edit-box-line align-bottom me-1" /> Edit</a>
                    </div>
                  </div>
                  <div className="progress animated-progress custom-progress progress-label">
                    <div className="progress-bar bg-danger" role="progressbar" style={{width: '30%'}} aria-valuenow={30} aria-valuemin={0} aria-valuemax={100}>
                      <div className="label">30%</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-4">
                    <div className="flex-grow-1">
                      <h5 className="card-title mb-0">Portfolio</h5>
                    </div>
                    <div className="flex-shrink-0">
                      <a href="javascript:void(0);" className="badge bg-light text-primary fs-12"><i className="ri-add-fill align-bottom me-1" /> Add</a>
                    </div>
                  </div>
                  <div className="mb-3 d-flex">
                    <div className="avatar-xs d-block flex-shrink-0 me-3">
                      <span className="avatar-title rounded-circle fs-16 bg-body text-body">
                        <i className="ri-github-fill" />
                      </span>
                    </div>
                    <input type="email" className="form-control" id="gitUsername" placeholder="Username" defaultValue="@daveadame" />
                  </div>
                  <div className="mb-3 d-flex">
                    <div className="avatar-xs d-block flex-shrink-0 me-3">
                      <span className="avatar-title rounded-circle fs-16 bg-primary">
                        <i className="ri-global-fill" />
                      </span>
                    </div>
                    <input type="text" className="form-control" id="websiteInput" placeholder="www.example.com" defaultValue="www.velzon.com" />
                  </div>
                  <div className="mb-3 d-flex">
                    <div className="avatar-xs d-block flex-shrink-0 me-3">
                      <span className="avatar-title rounded-circle fs-16 bg-success">
                        <i className="ri-dribbble-fill" />
                      </span>
                    </div>
                    <input type="text" className="form-control" id="dribbleName" placeholder="Username" defaultValue="@dave_adame" />
                  </div>
                  <div className="d-flex">
                    <div className="avatar-xs d-block flex-shrink-0 me-3">
                      <span className="avatar-title rounded-circle fs-16 bg-danger">
                        <i className="ri-pinterest-fill" />
                      </span>
                    </div>
                    <input type="text" className="form-control" id="pinterestName" placeholder="Username" defaultValue="Advance Dave" />
                  </div>
                </div>
              </div>
              {/*end card*/}
            </div>
            {/*end col*/}
            <div className="col-xxl-9">
              <div className="card mt-xxl-n5">
                <div className="card-header">
                  <ul className="nav nav-tabs-custom rounded card-header-tabs border-bottom-0" role="tablist">
                    <li className="nav-item">
                      <a className="nav-link active" data-bs-toggle="tab" href="#personalDetails" role="tab">
                        <i className="fas fa-home" /> Personal Details
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" data-bs-toggle="tab" href="#changePassword" role="tab">
                        <i className="far fa-user" /> Change Password
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" data-bs-toggle="tab" href="#experience" role="tab">
                        <i className="far fa-envelope" /> Experience
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" data-bs-toggle="tab" href="#privacy" role="tab">
                        <i className="far fa-envelope" /> Privacy Policy
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="card-body p-4">
                  <div className="tab-content">
                    <div className="tab-pane active" id="personalDetails" role="tabpanel">
                      <form action="javascript:void(0);">
                        <div className="row">
                          <div className="col-lg-6">
                            <div className="mb-3">
                              <label htmlFor="firstnameInput" className="form-label">First Name</label>
                              <input type="text" className="form-control" id="firstnameInput" placeholder="Enter your firstname" defaultValue="Dave" />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-6">
                            <div className="mb-3">
                              <label htmlFor="lastnameInput" className="form-label">Last Name</label>
                              <input type="text" className="form-control" id="lastnameInput" placeholder="Enter your lastname" defaultValue="Adame" />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-6">
                            <div className="mb-3">
                              <label htmlFor="phonenumberInput" className="form-label">Phone Number</label>
                              <input type="text" className="form-control" id="phonenumberInput" placeholder="Enter your phone number" defaultValue="+(1) 987 6543" />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-6">
                            <div className="mb-3">
                              <label htmlFor="emailInput" className="form-label">Email Address</label>
                              <input type="email" className="form-control" id="emailInput" placeholder="Enter your email" defaultValue="daveadame@velzon.com" />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-12">
                            <div className="mb-3">
                              <label htmlFor="JoiningdatInput" className="form-label">Joining Date</label>
                              <input type="text" className="form-control" data-provider="flatpickr" id="JoiningdatInput" data-date-format="d M, Y" data-deafult-date="24 Nov, 2021" placeholder="Select date" />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-12">
                            <div className="mb-3">
                              <label htmlFor="skillsInput" className="form-label">Skills</label>
                              <select className="form-control" name="skillsInput" data-choices data-choices-text-unique-true multiple id="skillsInput">
                                <option value="illustrator">Illustrator</option>
                                <option value="photoshop">Photoshop</option>
                                <option value="css">CSS</option>
                                <option value="html">HTML</option>
                                <option value="javascript" selected>Javascript</option>
                                <option value="python">Python</option>
                                <option value="php">PHP</option>
                              </select>
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-6">
                            <div className="mb-3">
                              <label htmlFor="designationInput" className="form-label">Designation</label>
                              <input type="text" className="form-control" id="designationInput" placeholder="Designation" defaultValue="Lead Designer / Developer" />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-6">
                            <div className="mb-3">
                              <label htmlFor="websiteInput1" className="form-label">Website</label>
                              <input type="text" className="form-control" id="websiteInput1" placeholder="www.example.com" defaultValue="www.velzon.com" />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-4">
                            <div className="mb-3">
                              <label htmlFor="cityInput" className="form-label">City</label>
                              <input type="text" className="form-control" id="cityInput" placeholder="City" defaultValue="California" />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-4">
                            <div className="mb-3">
                              <label htmlFor="countryInput" className="form-label">Country</label>
                              <input type="text" className="form-control" id="countryInput" placeholder="Country" defaultValue="United States" />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-4">
                            <div className="mb-3">
                              <label htmlFor="zipcodeInput" className="form-label">Zip Code</label>
                              <input type="text" className="form-control" minLength={5} maxLength={6} id="zipcodeInput" placeholder="Enter zipcode" defaultValue={90011} />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-12">
                            <div className="mb-3 pb-2">
                              <label htmlFor="exampleFormControlTextarea" className="form-label">Description</label>
                              <textarea className="form-control" id="exampleFormControlTextarea" placeholder="Enter your description" rows={3} defaultValue={"Hi I'm Anna Adame,It will be as simple as Occidental; in fact, it will be Occidental. To an English person, it will seem like simplified English, as a skeptical Cambridge friend of mine told me what Occidental is European languages are members of the same family."} />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-12">
                            <div className="hstack gap-2 justify-content-end">
                              <button type="submit" className="btn btn-secondary">Updates</button>
                              <button type="button" className="btn btn-soft-danger">Cancel</button>
                            </div>
                          </div>
                          {/*end col*/}
                        </div>
                        {/*end row*/}
                      </form>
                    </div>
                    {/*end tab-pane*/}
                    <div className="tab-pane" id="changePassword" role="tabpanel">
                      <form action="javascript:void(0);">
                        <div className="row g-2">
                          <div className="col-lg-4">
                            <div>
                              <label htmlFor="oldpasswordInput" className="form-label">Old Password*</label>
                              <input type="password" className="form-control" id="oldpasswordInput" placeholder="Enter current password" />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-4">
                            <div>
                              <label htmlFor="newpasswordInput" className="form-label">New Password*</label>
                              <input type="password" className="form-control" id="newpasswordInput" placeholder="Enter new password" />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-4">
                            <div>
                              <label htmlFor="confirmpasswordInput" className="form-label">Confirm Password*</label>
                              <input type="password" className="form-control" id="confirmpasswordInput" placeholder="Confirm password" />
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-12">
                            <div className="mb-3">
                              <a href="javascript:void(0);" className="link-primary text-decoration-underline">Forgot Password ?</a>
                            </div>
                          </div>
                          {/*end col*/}
                          <div className="col-lg-12">
                            <div className="text-end">
                              <button type="submit" className="btn btn-secondary">Change Password</button>
                            </div>
                          </div>
                          {/*end col*/}
                        </div>
                        {/*end row*/}
                      </form>
                      <div className="mt-4 mb-3 border-bottom pb-2">
                        <div className="float-end">
                          <a href="javascript:void(0);" className="link-primary">All Logout</a>
                        </div>
                        <h5 className="card-title">Login History</h5>
                      </div>
                      <div className="d-flex align-items-center mb-3">
                        <div className="flex-shrink-0 avatar-sm">
                          <div className="avatar-title bg-light text-primary rounded-3 fs-18">
                            <i className="ri-smartphone-line" />
                          </div>
                        </div>
                        <div className="flex-grow-1 ms-3">
                          <h6>iPhone 12 Pro</h6>
                          <p className="text-muted mb-0">Los Angeles, United States - March 16 at 2:47PM</p>
                        </div>
                        <div>
                          <a href="javascript:void(0);">Logout</a>
                        </div>
                      </div>
                      <div className="d-flex align-items-center mb-3">
                        <div className="flex-shrink-0 avatar-sm">
                          <div className="avatar-title bg-light text-primary rounded-3 fs-18">
                            <i className="ri-tablet-line" />
                          </div>
                        </div>
                        <div className="flex-grow-1 ms-3">
                          <h6>Apple iPad Pro</h6>
                          <p className="text-muted mb-0">Washington, United States - November 06 at 10:43AM</p>
                        </div>
                        <div>
                          <a href="javascript:void(0);">Logout</a>
                        </div>
                      </div>
                      <div className="d-flex align-items-center mb-3">
                        <div className="flex-shrink-0 avatar-sm">
                          <div className="avatar-title bg-light text-primary rounded-3 fs-18">
                            <i className="ri-smartphone-line" />
                          </div>
                        </div>
                        <div className="flex-grow-1 ms-3">
                          <h6>Galaxy S21 Ultra 5G</h6>
                          <p className="text-muted mb-0">Conneticut, United States - June 12 at 3:24PM</p>
                        </div>
                        <div>
                          <a href="javascript:void(0);">Logout</a>
                        </div>
                      </div>
                      <div className="d-flex align-items-center">
                        <div className="flex-shrink-0 avatar-sm">
                          <div className="avatar-title bg-light text-primary rounded-3 fs-18">
                            <i className="ri-macbook-line" />
                          </div>
                        </div>
                        <div className="flex-grow-1 ms-3">
                          <h6>Dell Inspiron 14</h6>
                          <p className="text-muted mb-0">Phoenix, United States - July 26 at 8:10AM</p>
                        </div>
                        <div>
                          <a href="javascript:void(0);">Logout</a>
                        </div>
                      </div>
                    </div>
                    {/*end tab-pane*/}
                    <div className="tab-pane" id="experience" role="tabpanel">
                      <form>
                        <div id="newlink">
                          <div id={1}>
                            <div className="row">
                              <div className="col-lg-12">
                                <div className="mb-3">
                                  <label htmlFor="jobTitle" className="form-label">Job Title</label>
                                  <input type="text" className="form-control" id="jobTitle" placeholder="Job title" defaultValue="Lead Designer / Developer" />
                                </div>
                              </div>
                              {/*end col*/}
                              <div className="col-lg-6">
                                <div className="mb-3">
                                  <label htmlFor="companyName" className="form-label">Company Name</label>
                                  <input type="text" className="form-control" id="companyName" placeholder="Company name" defaultValue="Themesbrand" />
                                </div>
                              </div>
                              {/*end col*/}
                              <div className="col-lg-6">
                                <div className="mb-3">
                                  <label htmlFor="experienceYear" className="form-label">Experience Years</label>
                                  <div className="row">
                                    <div className="col-lg-5">
                                      <select className="form-control" data-choices data-choices-search-false name="experienceYear" id="experienceYear">
                                        <option value>Select years</option>
                                        <option value="Choice 1">2001</option>
                                        <option value="Choice 2">2002</option>
                                        <option value="Choice 3">2003</option>
                                        <option value="Choice 4">2004</option>
                                        <option value="Choice 5">2005</option>
                                        <option value="Choice 6">2006</option>
                                        <option value="Choice 7">2007</option>
                                        <option value="Choice 8">2008</option>
                                        <option value="Choice 9">2009</option>
                                        <option value="Choice 10">2010</option>
                                        <option value="Choice 11">2011</option>
                                        <option value="Choice 12">2012</option>
                                        <option value="Choice 13">2013</option>
                                        <option value="Choice 14">2014</option>
                                        <option value="Choice 15">2015</option>
                                        <option value="Choice 16">2016</option>
                                        <option value="Choice 17" selected>2017</option>
                                        <option value="Choice 18">2018</option>
                                        <option value="Choice 19">2019</option>
                                        <option value="Choice 20">2020</option>
                                        <option value="Choice 21">2021</option>
                                        <option value="Choice 22">2022</option>
                                      </select>
                                    </div>
                                    {/*end col*/}
                                    <div className="col-auto align-self-center">
                                      to
                                    </div>
                                    {/*end col*/}
                                    <div className="col-lg-5">
                                      <select className="form-control" data-choices data-choices-search-false name="choices-single-default2">
                                        <option value>Select years</option>
                                        <option value="Choice 1">2001</option>
                                        <option value="Choice 2">2002</option>
                                        <option value="Choice 3">2003</option>
                                        <option value="Choice 4">2004</option>
                                        <option value="Choice 5">2005</option>
                                        <option value="Choice 6">2006</option>
                                        <option value="Choice 7">2007</option>
                                        <option value="Choice 8">2008</option>
                                        <option value="Choice 9">2009</option>
                                        <option value="Choice 10">2010</option>
                                        <option value="Choice 11">2011</option>
                                        <option value="Choice 12">2012</option>
                                        <option value="Choice 13">2013</option>
                                        <option value="Choice 14">2014</option>
                                        <option value="Choice 15">2015</option>
                                        <option value="Choice 16">2016</option>
                                        <option value="Choice 17">2017</option>
                                        <option value="Choice 18">2018</option>
                                        <option value="Choice 19">2019</option>
                                        <option value="Choice 20" selected>2020</option>
                                        <option value="Choice 21">2021</option>
                                        <option value="Choice 22">2022</option>
                                      </select>
                                    </div>
                                    {/*end col*/}
                                  </div>
                                  {/*end row*/}
                                </div>
                              </div>
                              {/*end col*/}
                              <div className="col-lg-12">
                                <div className="mb-3">
                                  <label htmlFor="jobDescription" className="form-label">Job Description</label>
                                  <textarea className="form-control" id="jobDescription" rows={3} placeholder="Enter description" defaultValue={"You always want to make sure that your fonts work well together and try to limit the number of fonts you use to three or less. Experiment and play around with the fonts that you already have in the software you're working with reputable font websites. "} />
                                </div>
                              </div>
                              {/*end col*/}
                              <div className="hstack gap-2 justify-content-end">
                                <a className="btn btn-danger" href="javascript:deleteEl(1)">Delete</a>
                              </div>
                            </div>
                            {/*end row*/}
                          </div>
                        </div>
                        <div id="newForm" style={{display: 'none'}}>
                        </div>
                        <div className="col-lg-12">
                          <div className="hstack gap-2">
                            <button type="submit" className="btn btn-primary">Update</button>
                            <a href="javascript:new_link()" className="btn btn-secondary">Add New</a>
                          </div>
                        </div>
                        {/*end col*/}
                      </form>
                    </div>
                    {/*end tab-pane*/}
                    <div className="tab-pane" id="privacy" role="tabpanel">
                      <div className="mb-4 pb-2">
                        <h5 className="card-title text-decoration-underline mb-3">Security:</h5>
                        <div className="d-flex flex-column flex-sm-row mb-4 mb-sm-0">
                          <div className="flex-grow-1">
                            <h6 className="fs-14 mb-1">Two-factor Authentication</h6>
                            <p className="text-muted">Two-factor authentication is an enhanced security meansur. Once enabled, you'll be required to give two types of identification when you log into Google Authentication and SMS are Supported.</p>
                          </div>
                          <div className="flex-shrink-0 ms-sm-3">
                            <a href="javascript:void(0);" className="btn btn-sm btn-primary">Enable Two-facor Authentication</a>
                          </div>
                        </div>
                        <div className="d-flex flex-column flex-sm-row mb-4 mb-sm-0 mt-2">
                          <div className="flex-grow-1">
                            <h6 className="fs-14 mb-1">Secondary Verification</h6>
                            <p className="text-muted">The first factor is a password and the second commonly includes a text with a code sent to your smartphone, or biometrics using your fingerprint, face, or retina.</p>
                          </div>
                          <div className="flex-shrink-0 ms-sm-3">
                            <a href="javascript:void(0);" className="btn btn-sm btn-primary">Set up secondary method</a>
                          </div>
                        </div>
                        <div className="d-flex flex-column flex-sm-row mb-4 mb-sm-0 mt-2">
                          <div className="flex-grow-1">
                            <h6 className="fs-14 mb-1">Backup Codes</h6>
                            <p className="text-muted mb-sm-0">A backup code is automatically generated for you when you turn on two-factor authentication through your iOS or Android Twitter app. You can also generate a backup code on twitter.com.</p>
                          </div>
                          <div className="flex-shrink-0 ms-sm-3">
                            <a href="javascript:void(0);" className="btn btn-sm btn-primary">Generate backup codes</a>
                          </div>
                        </div>
                      </div>
                      <div className="mb-3">
                        <h5 className="card-title text-decoration-underline mb-3">Application Notifications:</h5>
                        <ul className="list-unstyled mb-0">
                          <li className="d-flex">
                            <div className="flex-grow-1">
                              <label htmlFor="directMessage" className="form-check-label fs-14">Direct messages</label>
                              <p className="text-muted">Messages from people you follow</p>
                            </div>
                            <div className="flex-shrink-0">
                              <div className="form-check form-switch">
                                <input className="form-check-input" type="checkbox" role="switch" id="directMessage" defaultChecked />
                              </div>
                            </div>
                          </li>
                          <li className="d-flex mt-2">
                            <div className="flex-grow-1">
                              <label className="form-check-label fs-14" htmlFor="desktopNotification">
                                Show desktop notifications
                              </label>
                              <p className="text-muted">Choose the option you want as your default setting. Block a site: Next to "Not allowed to send notifications," click Add.</p>
                            </div>
                            <div className="flex-shrink-0">
                              <div className="form-check form-switch">
                                <input className="form-check-input" type="checkbox" role="switch" id="desktopNotification" defaultChecked />
                              </div>
                            </div>
                          </li>
                          <li className="d-flex mt-2">
                            <div className="flex-grow-1">
                              <label className="form-check-label fs-14" htmlFor="emailNotification">
                                Show email notifications
                              </label>
                              <p className="text-muted"> Under Settings, choose Notifications. Under Select an account, choose the account to enable notifications for. </p>
                            </div>
                            <div className="flex-shrink-0">
                              <div className="form-check form-switch">
                                <input className="form-check-input" type="checkbox" role="switch" id="emailNotification" />
                              </div>
                            </div>
                          </li>
                          <li className="d-flex mt-2">
                            <div className="flex-grow-1">
                              <label className="form-check-label fs-14" htmlFor="chatNotification">
                                Show chat notifications
                              </label>
                              <p className="text-muted">To prevent duplicate mobile notifications from the Gmail and Chat apps, in settings, turn off Chat notifications.</p>
                            </div>
                            <div className="flex-shrink-0">
                              <div className="form-check form-switch">
                                <input className="form-check-input" type="checkbox" role="switch" id="chatNotification" />
                              </div>
                            </div>
                          </li>
                          <li className="d-flex mt-2">
                            <div className="flex-grow-1">
                              <label className="form-check-label fs-14" htmlFor="purchaesNotification">
                                Show purchase notifications
                              </label>
                              <p className="text-muted">Get real-time purchase alerts to protect yourself from fraudulent charges.</p>
                            </div>
                            <div className="flex-shrink-0">
                              <div className="form-check form-switch">
                                <input className="form-check-input" type="checkbox" role="switch" id="purchaesNotification" />
                              </div>
                            </div>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="card-title text-decoration-underline mb-3">Delete This Account:</h5>
                        <p className="text-muted">Go to the Data &amp; Privacy section of your profile Account. Scroll to "Your data &amp; privacy options." Delete your Profile Account. Follow the instructions to delete your account :</p>
                        <div>
                          <input type="password" className="form-control" id="passwordInput" placeholder="Enter your password" defaultValue="make@321654987" style={{maxWidth: 265}} />
                        </div>
                        <div className="hstack gap-2 mt-3">
                          <a href="javascript:void(0);" className="btn btn-soft-danger">Close &amp; Delete This Account</a>
                          <a href="javascript:void(0);" className="btn btn-light">Cancel</a>
                        </div>
                      </div>
                    </div>
                    {/*end tab-pane*/}
                  </div>
                </div>
              </div>
            </div>
            {/*end col*/}
          </div>
          {/*end row*/}
        </div>
        {/* container-fluid */}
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
    </div>
    {/* end main content*/}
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
  {/* profile-setting init js */}
  {/* App js */}
</div>


    </>
  );
}

export default Profile;
