import Dashboard from "../Pages/Dashboard/Dashboard";
import DashboardRouter from "../Pages/Dashboard/DashboardRouter";
import GuestEmployee from "../Pages/EmployeeManagement/GuestEmployee";
import EmployeeStatus from "../Pages/EmployeeManagement/EmployeeStatus";
import Setting from "../Pages/Configuration/Setting";
import DocumentVerification from "../Pages/EmployeeManagement/DocumentVerification";
import ApprovedEmployees from "../Pages/EmployeeManagement/ApprovedEmployees";
import Letters from "../Pages/EmployeeManagement/Letters";
import LetterHead from "../Pages/Configuration/LetterHead";
import Department from "../Pages/Masters/Department";
import Designation from "../Pages/Masters/Designation";
import EmployeeDocumentTypes from "../Pages/Masters/EmployeeDocumentTypes";
import Grades from "../Pages/Masters/Grades";
import Locations from "../Pages/Masters/Locations";
import CandidateDetailsList from "../Pages/EmployeeManagement/CandidateDetailsList";
import SalrayHeade from "../Pages/Masters/SalrayHeade";
import SalrayStatutory from "../Pages/Masters/SalaryStatutory";
import Profile from "../Pages/EmployeeProfileDetails/Profile";
import Documents from "../Pages/EmployeeProfileDetails/Documents";
import CandidateLetters from "../Pages/EmployeeProfileDetails/CandidateLetters";
import SalaryDetails from "../Pages/EmployeeProfileDetails/SalaryDetails";
import NewLetter from "../Pages/LetterManagement/NewLetter";
import LetterList from "../Pages/LetterManagement/LetterList";
import LeaveType from "../Pages/Masters/LeaveType";
import LeaveTypeList from "../Pages/Masters/LeaveTypeList";
import Agencies from "../Pages/Masters/Agencies";
import UpdateCandidate from "../Pages/EmployeeManagement/UpdateCandidate";
import CandidateBackgroundVerification from "../Pages/EmployeeManagement/BackgroundVerification";
import EmployeeList from "../Pages/PayrollManagement/EmployeeList";
import Login from "../Pages/LoginPage/Login";
import SignUP from "../Pages/LoginPage/SignUP";
import SetPassword from "../Pages/LoginPage/SetPassword";
import UserProfile from "../Pages/UserProfiles/UserProfile";
// import LeadManagement from "../Pages/LeadManagement/LeadManagement";
import UpdateProfile from "../Pages/UserProfiles/UpdateProfile";
import AddEmployee from "../Pages/EmployeeManagement/AddEmployee";
import TeamAssignment from "../Pages/TeamManagement/TeamAssignment";
import SimpleTeamAssignment from "../Pages/TeamManagement/SimpleTeamAssignment";
import MyTeam from "../Pages/TeamManagement/MyTeam";
import MyTeamInfo from "../Pages/TeamManagement/MyTeamInfo";
import LeadAssignments from "../Pages/TeamManagement/LeadAssignments";
import TodaysAssignedTasks from "../Pages/ExecutiveDashboard/TodaysAssignedTasks";
import LeadManagement from "../Pages/ExecutiveDashboard/LeadManagement";

// routes.js
const routes = [
  ////////////////////// Dashboard Routing ///////////////////////////
  { path: "/", element: <DashboardRouter /> },
  { path: "/dashboard", element: <DashboardRouter /> },
  { path: "/admin/dashboard", element: <DashboardRouter /> },
  { path: "/tl/dashboard", element: <DashboardRouter /> },
  { path: "/exec/dashboard", element: <DashboardRouter /> },
  

   ////////////////////// Profiles Routing ///////////////////////////
  { path: "/UserProfile", element: <UserProfile /> },
  { path: "/UpdateProfile", element: <UpdateProfile /> },


   ////////////////////// Lead Management Routing ///////////////////////////
  { path: "/LeadManagement", element: <LeadManagement /> },
  { path: "/TodaysAssignedTasks", element: <TodaysAssignedTasks /> },
  
   ////////////////////// Employee Management Routing (Admin Only) ///////////////////////////
  { path: "/AddEmployee", element: <AddEmployee /> },
  { path: "/TeamAssignment", element: <SimpleTeamAssignment /> },
  
   ////////////////////// Team Management Routing ///////////////////////////
  { path: "/MyTeam", element: <MyTeam /> },
  { path: "/MyTeamInfo", element: <MyTeamInfo /> },
  { path: "/LeadAssignments", element: <LeadAssignments /> },
  
  ////////////////////// Employee Management Routing ///////////////////////////
  { path: "/GuestEmployee/:master_program_id?", element: <GuestEmployee /> },
  { path: "/EmployeeStatus/:master_program_id?", element: <EmployeeStatus /> },
  {
    path: "/DocumentVerification/:master_program_id?",
    element: <DocumentVerification />,
  },

  {
    path: "/BackgroundVerification/:master_program_id?",
    element: <CandidateBackgroundVerification />,
  },
  { path: "/Letters/:master_program_id?", element: <Letters /> },
  { path: "/Employee/UpdateCandidate/:employee_id?", element: <UpdateCandidate /> },


  
  ////////////////////// Letter Management Routing ///////////////////////////
   
  { path: "/NewLetter", element: <NewLetter /> },
  { path: "/LetterList", element: <LetterList /> },
  { path: "/Agencies", element: <Agencies /> },



  ////////////////////// Master Management Routing ///////////////////////////
  { path: "/Departments/:master_program_id?", element: <Department /> },

  { path: "/Designation/:master_program_id?", element:<Designation/> },

  { path: "/EmployeeDocumentTypes/:master_program_id?", element:<EmployeeDocumentTypes/> },

  { path: "/Grades/:master_program_id?", element:<Grades/> },

  { path: "/Locations/:master_program_id?", element:<Locations/> },
  { path: "/SalrayHeade/:master_program_id?", element:<SalrayHeade/> },

  { path: "/SalrayStatutory/:master_program_id?", element:<SalrayStatutory/> },


  { path: "/LeaveType", element:<LeaveType/> },
  { path: "/LeaveTypeList", element:<LeaveTypeList/> },

  

  
  
  ////////////////////// Employee Enrollment Routing ///////////////////////////
  { path: "/ApprovedEmployees/:master_program_id?", element:<ApprovedEmployees/> },


  ////////////////////// Attendence Management Routing ///////////////////////////


  ////////////////////// Reports Routing ///////////////////////////

  ////////////////////// Configuration Routing ///////////////////////////
  { path: "/Setting", element: <Setting /> },
  { path: "/LetterHead", element: <LetterHead /> },
  
  
  ////////////////////// SubmitedLists Routing ///////////////////////////
  { path: "/CandidateDetailsList/:master_program_id?", element: <CandidateDetailsList /> },
 
  { path: "/Profile/:employee_id?", element: <Profile /> },
  { path: "/Documents/:employee_id?", element: <Documents /> },
  { path: "/CandidateLetters/:employee_id?", element: <CandidateLetters /> },
 
  { path: "/SalaryDetails/:employee_id?", element: <SalaryDetails /> },

  
    ////////////////////// Reports Routing ///////////////////////////



    ////////////////////// Payroll Management Routing ///////////////////////////
    { path: "/EmployeeList", element: <EmployeeList /> },

];

export default routes;
