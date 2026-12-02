const express = require("express");

const router = express.Router();

const {
    getOverallDashboard
} = require("../controllers/dashboardController");


// ==========================================
// OVERALL PUBLIC DASHBOARD
// ==========================================

router.get(
    "/overall",
    getOverallDashboard
);


module.exports = router;