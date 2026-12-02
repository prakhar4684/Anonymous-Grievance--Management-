const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Complaint = require("../models/Complaint");
const Page = require("../models/Page");
const Coordinator = require("../models/Coordinator");
const Organization = require("../models/Organization");

// ==========================================
// 1. COORDINATOR LOGIN
// ==========================================
const loginCoordinator = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Official email and password are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const coordinator = await Coordinator.findOne({
            email: normalizedEmail,
            isActive: true,
        })
        .populate("organizationId", "name organizationId")
        .populate("pageId", "name");

        if (!coordinator) {
            return res.status(401).json({
                message: "No active coordinator account found with this email"
            });
        }

        if (!coordinator.password) {
            return res.status(401).json({
                message: "Account not activated. Please use the activation link sent to your email to set a password."
            });
        }

        const isMatch = await bcrypt.compare(password, coordinator.password);
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: coordinator._id,
                coordinatorId: coordinator._id,
                email: coordinator.email,
                organizationId: coordinator.organizationId?._id,
                pageId: coordinator.pageId?._id,
                role: "coordinator",
            },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            message: "Coordinator login successful",
            token,
            coordinator: {
                id: coordinator._id,
                _id: coordinator._id,
                name: coordinator.name,
                employeeId: coordinator.employeeId,
                email: coordinator.email,
                designation: coordinator.designation,
                organization: coordinator.organizationId,
                department: coordinator.pageId,
                role: "coordinator",
            },
        });

    } catch (error) {
        console.error("Coordinator login error:", error);
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// ==========================================
// 2. COORDINATOR ACCOUNT ACTIVATION
// ==========================================
const activateCoordinator = async (req, res) => {
    try {
        const { token, password } = req.body;

        if (!token || !password || password.trim().length < 6) {
            return res.status(400).json({
                message: "Valid activation token and password (min 6 chars) are required"
            });
        }

        const coordinator = await Coordinator.findOne({
            activationToken: token,
            activationExpires: { $gt: new Date() },
            isActive: true,
        });

        if (!coordinator) {
            return res.status(400).json({
                message: "Activation token is invalid or has expired. Please contact your institute administrator."
            });
        }

        const hashedPassword = await bcrypt.hash(password.trim(), 10);
        coordinator.password = hashedPassword;
        coordinator.isActivated = true;
        coordinator.activationToken = null;
        coordinator.activationExpires = null;
        await coordinator.save();

        return res.status(200).json({
            message: "Account activated successfully! You may now sign in with your credentials."
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// ==========================================
// 3. GET LOGGED-IN COORDINATOR PROFILE
// ==========================================
const getCoordinatorMe = async (req, res) => {
    try {
        const coordinator = req.coordinator;

        return res.status(200).json({
            coordinator: {
                id: coordinator._id,
                _id: coordinator._id,
                name: coordinator.name,
                employeeId: coordinator.employeeId,
                email: coordinator.email,
                designation: coordinator.designation,
                organization: coordinator.organizationId,
                department: coordinator.pageId,
                role: "coordinator",
            }
        });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

// ==========================================
// 4. GET GRIEVANCES ASSIGNED TO THIS COORDINATOR ONLY
// ==========================================
const getCoordinatorGrievances = async (req, res) => {
    try {
        const coordId = req.coordinatorId;
        const { status, search, sortBy } = req.query;

        let query = { coordinatorId: coordId };

        if (status && status !== "ALL") {
            query.status = status;
        }

        if (search && search.trim()) {
            const regex = new RegExp(search.trim(), "i");
            query.$or = [
                { complaintId: regex },
                { title: regex },
                { description: regex }
            ];
        }

        const sortOrder = sortBy === "oldest" ? 1 : -1;

        const complaints = await Complaint.find(query)
            .populate("pageId", "name")
            .sort({ createdAt: sortOrder });

        // Calculate metrics
        const allAssigned = await Complaint.find({ coordinatorId: coordId });
        const total = allAssigned.length;
        const pending = allAssigned.filter(c => c.status === "Submitted" || c.status === "Pending" || c.status === "Under Review").length;
        const inProgress = allAssigned.filter(c => c.status === "In Progress").length;
        const resolved = allAssigned.filter(c => c.status === "Resolved").length;
        const rejected = allAssigned.filter(c => c.status === "Rejected").length;

        return res.status(200).json({
            complaints,
            statistics: {
                total,
                pending,
                inProgress,
                resolved,
                rejected
            }
        });
    } catch (error) {
        console.error("Coordinator grievances error:", error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

// ==========================================
// 5. UPDATE GRIEVANCE STATUS (ASSIGNED COORDINATOR ONLY)
// ==========================================
const updateGrievanceStatus = async (req, res) => {
    try {
        const coordId = req.coordinatorId;
        const { complaintId } = req.params;
        const { status, rejectionReason, remark } = req.body;

        const allowedStatuses = [
            "Submitted",
            "Under Review",
            "In Progress",
            "Resolved",
            "Rejected",
            // Backward compatibility:
            "Pending"
        ];

        if (!status || !allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status value",
                allowedStatuses,
            });
        }

        let complaint = null;
        if (mongoose.Types.ObjectId.isValid(complaintId)) {
            complaint = await Complaint.findById(complaintId);
        }
        if (!complaint) {
            complaint = await Complaint.findOne({ complaintId });
        }

        if (!complaint) {
            return res.status(404).json({ message: "Grievance record not found" });
        }

        // Strict assignment verification: must be assigned to THIS coordinator
        if (!complaint.coordinatorId || complaint.coordinatorId.toString() !== coordId.toString()) {
            return res.status(403).json({
                message: "Forbidden: You are not authorized to update grievances assigned to another coordinator."
            });
        }

        if (status === "Rejected" && (!rejectionReason || !rejectionReason.trim())) {
            return res.status(400).json({
                message: "A rejection reason is required when rejecting a grievance."
            });
        }

        complaint.status = status;
        if (rejectionReason) {
            complaint.rejectionReason = rejectionReason.trim();
        }

        if (remark && remark.trim()) {
            complaint.internalRemarks.push({
                author: req.coordinator.name,
                role: "coordinator",
                text: remark.trim(),
            });
        }

        await complaint.save();

        return res.status(200).json({
            message: `Grievance status updated to "${status}"`,
            complaint: {
                complaintId: complaint.complaintId,
                status: complaint.status,
                rejectionReason: complaint.rejectionReason,
                updatedAt: complaint.updatedAt,
            }
        });

    } catch (error) {
        console.error("Update grievance error:", error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

module.exports = {
    loginCoordinator,
    activateCoordinator,
    getCoordinatorMe,
    getCoordinatorGrievances,
    updateGrievanceStatus,
};