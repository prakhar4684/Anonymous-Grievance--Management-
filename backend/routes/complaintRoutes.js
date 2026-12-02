const express = require("express");

const {
    createComplaint,
    getComplaintById,
} = require("../controllers/complaintController");

const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// ==========================================
// CREATE COMPLAINT
// ==========================================
// Field name for files:
// attachments
//
// Maximum:
// 5 files
//
// Supported:
// image / video / audio
// ==========================================

router.post(
    "/create",
    upload.array("attachments", 5),
    createComplaint
);

// ==========================================
// GET COMPLAINT BY ID OR CODE
// ==========================================

router.get(
    "/:id",
    getComplaintById
);

module.exports = router;