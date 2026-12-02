const express = require("express");
const router = express.Router();

const {
    loginCoordinator,
    activateCoordinator,
    getCoordinatorMe,
    getCoordinatorGrievances,
    updateGrievanceStatus,
} = require("../controllers/coordinatorController");

const { authenticate, requireRole } = require("../middleware/authMiddleware");

// ==========================================
// PUBLIC COORDINATOR AUTH & ACTIVATION
// ==========================================
router.post("/login", loginCoordinator);
router.post("/activate", activateCoordinator);

// ==========================================
// PROTECTED COORDINATOR ENDPOINTS (ROLE: COORDINATOR)
// ==========================================
router.use(authenticate);
router.use(requireRole(["coordinator"]));

// Coordinator Profile
router.get("/me", getCoordinatorMe);

// Grievances Assigned to this Coordinator
router.get("/grievances", getCoordinatorGrievances);

// Status Update on Assigned Grievance
router.patch("/grievances/:complaintId/status", updateGrievanceStatus);
router.patch("/complaints/:complaintId/status", updateGrievanceStatus);

module.exports = router;