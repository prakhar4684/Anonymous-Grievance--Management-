const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Page = require("../models/Page");
const Organization = require("../models/Organization");
const {
    registerInstitute,
    loginInstitute,
    getInstituteMe
} = require("../controllers/instituteController");
const { authenticate, requireRole } = require("../middleware/authMiddleware");

// ==========================================
// PUBLIC INSTITUTES LIST (FOR COMPLAINT SUBMISSION)
// ==========================================
router.get("/", async (req, res) => {
    try {
        const organizations = await Organization.find({ isActive: { $ne: false } })
            .select("_id name organizationId address description")
            .sort({ name: 1 });

        return res.status(200).json({ organizations });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
});

// ==========================================
// DYNAMIC DEPARTMENTS FOR SELECTED INSTITUTE (PUBLIC)
// ==========================================
router.get("/:organizationId/departments", async (req, res) => {
    try {
        const { organizationId } = req.params;

        let org = null;
        if (mongoose.Types.ObjectId.isValid(organizationId)) {
            org = await Organization.findById(organizationId);
        }
        if (!org) {
            org = await Organization.findOne({ organizationId, isActive: { $ne: false } });
        }

        if (!org) {
            return res.status(404).json({ message: "Institute not found" });
        }

        const departments = await Page.find({ organizationId: org._id, isActive: { $ne: false } })
            .select("_id name description")
            .sort({ name: 1 });

        return res.status(200).json({ departments, pages: departments });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
});

// ==========================================
// SINGLE INSTITUTE DETAILS (PUBLIC)
// ==========================================
router.get("/:organizationId", async (req, res) => {
    try {
        const { organizationId } = req.params;

        let org = null;
        if (mongoose.Types.ObjectId.isValid(organizationId)) {
            org = await Organization.findById(organizationId);
        }
        if (!org) {
            org = await Organization.findOne({ organizationId, isActive: true });
        }

        if (!org) {
            return res.status(404).json({ message: "Institute not found" });
        }

        const pages = await Page.find({ organizationId: org._id, isActive: true }).select("_id name");

        return res.status(200).json({
            organization: {
                id: org._id,
                _id: org._id,
                name: org.name,
                organizationId: org.organizationId,
                address: org.address,
                pages,
            }
        });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
});

// ==========================================
// COMPATIBILITY ALIASES FOR INSTITUTE AUTH
// ==========================================
router.post("/register", registerInstitute);
router.post("/login", loginInstitute);
router.get("/me", authenticate, requireRole(["institute"]), getInstituteMe);

module.exports = router;