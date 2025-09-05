const express = require("express");
const router = express.Router();
const AuthMiddleware = require("../Middleware/AuthMiddleware");

const LocationsController = require("../Controller/Masters/LocationsController");
const GradesController = require("../Controller/Masters/GradesController");
const EmployeesDocumentsController = require("../Controller/Masters/EmployeesDocumentsController");
const DesignationsController = require("../Controller/Masters/DesignationsController");
const DepartmentsController = require("../Controller/Masters/DepartmentsController");
const SalaryHeadsController = require("../Controller/Masters/SalaryHeadsController");
const SalaryStatutorysController = require("../Controller/Masters/SalaryStatutorysController");
const LetterHeadsController = require("../Controller/Masters/LetterHeadsController");
const CompanyLettersController = require("../Controller/Masters/CompanyLettersController");
const CompaniesVerificationAgenciesController = require("../Controller/Masters/CompaniesVerificationAgenciesController");


router.post("/CreateLocation", AuthMiddleware.Auth, LocationsController.CreateLocation);
router.post("/DeleteLocation",AuthMiddleware.Auth, LocationsController.DeleteLocation);
router.get("/GetLocations",AuthMiddleware.Auth, LocationsController.GetLocations);
router.get("/GetLocationInfo",AuthMiddleware.Auth, LocationsController.GetLocationInfo);

router.post("/CreateGrade", AuthMiddleware.Auth, GradesController.CreateGrade);
router.post("/DeleteGrade",AuthMiddleware.Auth, GradesController.DeleteGrade);
router.get("/GetGrades",AuthMiddleware.Auth, GradesController.GetGrades);
router.get("/GetGradeInfo",AuthMiddleware.Auth, GradesController.GetGradeInfo);

router.post("/CreateEmployeeDocumentType", AuthMiddleware.Auth, EmployeesDocumentsController.CreateEmployeeDocumentType);
router.post("/DeleteEmployeeDocumentType",AuthMiddleware.Auth, EmployeesDocumentsController.DeleteEmployeeDocumentType);
router.get("/GetEmployeesDocumentsTypes",AuthMiddleware.Auth, EmployeesDocumentsController.GetEmployeesDocumentsTypes);
router.get("/GetEmployeeDocumentTypeInfo",AuthMiddleware.Auth, EmployeesDocumentsController.GetEmployeeDocumentTypeInfo);



router.post("/CreateDesignation", AuthMiddleware.Auth, DesignationsController.CreateDesignation);
router.post("/DeleteDesignation",AuthMiddleware.Auth, DesignationsController.DeleteDesignation);
router.get("/GetDesignations",AuthMiddleware.Auth, DesignationsController.GetDesignations);
router.get("/GetDesignationInfo",AuthMiddleware.Auth, DesignationsController.GetDesignationInfo);

router.post("/CreateDepartment", AuthMiddleware.Auth, DepartmentsController.CreateDepartment);
router.post("/DeleteDepartment",AuthMiddleware.Auth, DepartmentsController.DeleteDepartment);
router.get("/GetDepartments",AuthMiddleware.Auth, DepartmentsController.GetDepartments);
router.get("/GetDepartmentInfo",AuthMiddleware.Auth, DepartmentsController.GetDepartmentInfo);

router.post("/CreateSalaryHead", AuthMiddleware.Auth, SalaryHeadsController.CreateSalaryHead);
router.post("/DeleteSalaryHead",AuthMiddleware.Auth, SalaryHeadsController.DeleteSalaryHead);
router.get("/GetSalaryHeads",AuthMiddleware.Auth, SalaryHeadsController.GetSalaryHeads);
router.get("/GetSalaryHeadInfo",AuthMiddleware.Auth, SalaryHeadsController.GetSalaryHeadInfo);
router.get("/GetSalaryHeadList",AuthMiddleware.Auth, SalaryHeadsController.GetSalaryHeadList);

router.post("/CreateSalaryStatutory", AuthMiddleware.Auth, SalaryStatutorysController.CreateSalaryStatutory);
router.post("/DeleteSalaryStatutory",AuthMiddleware.Auth, SalaryStatutorysController.DeleteSalaryStatutory);
router.get("/GetSalaryStatutorys",AuthMiddleware.Auth, SalaryStatutorysController.GetSalaryStatutorys);
router.get("/GetSalaryStatutoryInfo",AuthMiddleware.Auth, SalaryStatutorysController.GetSalaryStatutoryInfo);
router.get("/GetSalaryStatutoryList",AuthMiddleware.Auth, SalaryStatutorysController.GetSalaryStatutoryList);

router.post("/CreateLetterHead", AuthMiddleware.Auth, LetterHeadsController.CreateLetterHead);
router.post("/DeleteLetterHead",AuthMiddleware.Auth, LetterHeadsController.DeleteLetterHead);
router.get("/GetLetterHeads",AuthMiddleware.Auth, LetterHeadsController.GetLetterHeads);
router.get("/GetLetterHeadInfo",AuthMiddleware.Auth, LetterHeadsController.GetLetterHeadInfo);


router.post("/CreateCompanyLetter", AuthMiddleware.Auth, CompanyLettersController.CreateCompanyLetter);
router.post("/DeleteCompanyLetter",AuthMiddleware.Auth, CompanyLettersController.DeleteCompanyLetter);
router.get("/GetCompanyLetters",AuthMiddleware.Auth, CompanyLettersController.GetCompanyLetters);
router.get("/GetCompanyLetterInfo",AuthMiddleware.Auth, CompanyLettersController.GetCompanyLetterInfo);
router.get("/GetCompanyLettersList",AuthMiddleware.Auth, CompanyLettersController.GetCompanyLettersList);

router.post("/CreateVerificationAgency", AuthMiddleware.Auth, CompaniesVerificationAgenciesController.CreateVerificationAgency);
router.post("/DeleteVerificationAgency",AuthMiddleware.Auth, CompaniesVerificationAgenciesController.DeleteVerificationAgency);
router.post("/UpdateVerificationByCompany",AuthMiddleware.Auth, CompaniesVerificationAgenciesController.UpdateVerificationByCompany);
router.post("/AssignAgency",AuthMiddleware.Auth, CompaniesVerificationAgenciesController.AssignAgency);
router.get("/GetVerificationAgencies",AuthMiddleware.Auth, CompaniesVerificationAgenciesController.GetVerificationAgencies);
router.get("/GetVerificationAgencyInfo",AuthMiddleware.Auth, CompaniesVerificationAgenciesController.GetVerificationAgencyInfo);
router.get("/GetVerificationAgencyList",AuthMiddleware.Auth, CompaniesVerificationAgenciesController.GetVerificationAgencyList);

module.exports = router;