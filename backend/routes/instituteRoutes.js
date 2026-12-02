const express = require("express");
const router = express.Router();

const {
    registerInstitute,
    loginInstitute,
    getInstituteMe,
    getDepartments,
    createDepartment,
    deleteDepartment,
    getCoordinators,
    createCoordinator,
    updateCoordinator,
    getAuthorizedCoordinatorDashboard,
    getInstituteGrievances,
    assignGrievanceCoordinator,
} = require("../controllers/instituteController");

const { authenticate, requireRole } = require("../middleware/authMiddleware");

// ==========================================
// PUBLIC INSTITUTE AUTH
// ==========================================
router.post("/register", registerInstitute);
router.post("/login", loginInstitute);

// ==========================================
// PROTECTED INSTITUTE MANAGEMENT (ROLE: INSTITUTE)
// ==========================================
router.use(authenticate);
router.use(requireRole(["institute"]));

// Institute Profile
router.get("/me", getInstituteMe);

// Departments
router.get("/departments", getDepartments);
router.post("/departments", createDepartment);
router.delete("/departments/:departmentId", deleteDepartment);

// Coordinators (Employees)
router.get("/coordinators", getCoordinators);
router.post("/coordinators", createCoordinator);
router.patch("/coordinators/:coordinatorId", updateCoordinator);
router.get("/coordinators/:coordinatorId/dashboard", getAuthorizedCoordinatorDashboard);

// Grievances
router.get("/grievances", getInstituteGrievances);
router.patch("/grievances/:complaintId/assign", assignGrievanceCoordinator);

module.exports = router;
