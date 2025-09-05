const express = require("express");
var router = express.Router();

const LoginController = require("../Controller/Users/LoginController");
const AdminController = require("../Controller/Users/AdminController");
const EmployeeController = require("../Controller/Employees/EmployeeController");
const AuthMiddleware = require("../Middleware/AuthMiddleware");

// Unified Employee Authentication (Main Login System)
router.post("/Login", LoginController.Login);
router.post("/refresh", LoginController.RefreshToken);
router.post("/logout", AuthMiddleware.Auth, LoginController.Logout);

// Legacy login route (for migration period only)
router.post("/LegacyLogin", LoginController.LegacyLogin);

// Admin registration (System Admin only)
router.post("/admin/register", AdminController.Register);
router.get("/admin/roles", AdminController.GetRoles);

// Employee Management (Admin access required)
router.post("/employees", AuthMiddleware.Auth, AuthMiddleware.RequirePermission('employee_management'), EmployeeController.CreateEmployee);
router.get("/employees", AuthMiddleware.Auth, EmployeeController.GetEmployees);
router.get("/employees/:id", AuthMiddleware.Auth, EmployeeController.GetEmployee);
router.put("/employees/:id", AuthMiddleware.Auth, AuthMiddleware.RequirePermission('employee_management'), EmployeeController.UpdateEmployee);
router.delete("/employees/:id", AuthMiddleware.Auth, AuthMiddleware.RequirePermission('employee_management'), EmployeeController.DeleteEmployee);
router.post("/employees/:id/reset-password", AuthMiddleware.Auth, AuthMiddleware.RequirePermission('employee_management'), EmployeeController.ResetPassword);

module.exports = router;