const express = require("express");
const router = express.Router();
const AuthMiddleware = require("../Middleware/AuthMiddleware");

const EmployeesController = require("../Controller/Employees/EmployeesController");
const DocumentsController = require("../Controller/Employees/DocumentsController");
const EmployeesListController = require("../Controller/Employees/EmployeesListController");
const EmployeesQualificationController = require("../Controller/Employees/EmployeesQualificationController");
const EmployeesWorkExperienceController = require("../Controller/Employees/EmployeesWorkExperienceController");


router.post("/CreateEmployee", AuthMiddleware.Auth, EmployeesController.CreateEmployee);
router.post("/DeleteEmployee",AuthMiddleware.Auth, EmployeesController.DeleteEmployee);
router.get("/GetEmployees",AuthMiddleware.Auth, EmployeesController.GetEmployees);
router.get("/GetEmployeeInfo",AuthMiddleware.Auth, EmployeesController.GetEmployeeInfo);
router.get("/GetCompanyEmployeeDocumentType",AuthMiddleware.Auth, EmployeesController.GetCompanyEmployeeDocumentType);
router.get("/GetMasters",AuthMiddleware.Auth, EmployeesController.GetMasters);
// router.get("/TestNotification", AuthMiddleware.Auth, EmployeesController.TestNotification);



router.get("/GetProfile",AuthMiddleware.Auth, EmployeesController.GetProfile);
router.get("/GetMastersEmployee",AuthMiddleware.Auth, EmployeesController.GetMastersEmployee);
router.post("/AcceptRejectLetter",AuthMiddleware.Auth, EmployeesController.AcceptRejectLetter); 
router.post("/UploadEmployeeDocument", AuthMiddleware.Auth, DocumentsController.UploadEmployeeDocument);
router.post("/VerifyDocument", AuthMiddleware.Auth, DocumentsController.VerifyDocument);
router.post("/UnVerifyDocument", AuthMiddleware.Auth, DocumentsController.UnVerifyDocument);
router.post("/RemarkDocument", AuthMiddleware.Auth, DocumentsController.RemarkDocument);


router.get("/GetEmployeesByDocumentVerification",AuthMiddleware.Auth, EmployeesListController.GetEmployeesByDocumentVerification);
router.get("/GetEmployeesByLetters",AuthMiddleware.Auth, EmployeesListController.GetEmployeesByLetters);
router.get("/GetEmployeesByStatus",AuthMiddleware.Auth, EmployeesListController.GetEmployeesByStatus);
router.get("/GetEmployeesByBackgroundVerification",AuthMiddleware.Auth, EmployeesListController.GetEmployeesByBackgroundVerification);
router.get("/GetEmployeesByBackgroundVerified",AuthMiddleware.Auth, EmployeesListController.GetEmployeesByBackgroundVerified);

router.post("/CreateEmployeeQualification", AuthMiddleware.Auth, EmployeesQualificationController.CreateEmployeeQualification);
router.post("/DeleteEmployeeQualification",AuthMiddleware.Auth, EmployeesQualificationController.DeleteEmployeeQualification);
router.get("/GetEmployeeQualifications",AuthMiddleware.Auth, EmployeesQualificationController.GetEmployeeQualifications);
router.get("/GetEmployeeQualificationInfo",AuthMiddleware.Auth, EmployeesQualificationController.GetEmployeeQualificationInfo);

router.post("/CreateEmployeeWorkExperience", AuthMiddleware.Auth, EmployeesWorkExperienceController.CreateEmployeeWorkExperience);
router.post("/DeleteEmployeeWorkExperience",AuthMiddleware.Auth, EmployeesWorkExperienceController.DeleteEmployeeWorkExperience);
router.get("/GetEmployeeWorkExperiences",AuthMiddleware.Auth, EmployeesWorkExperienceController.GetEmployeeWorkExperiences);
router.get("/GetEmployeeWorkExperienceInfo",AuthMiddleware.Auth, EmployeesWorkExperienceController.GetEmployeeWorkExperienceInfo);

module.exports = router;