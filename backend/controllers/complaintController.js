const mongoose = require("mongoose");
const Complaint = require("../models/Complaint");
const Organization = require("../models/Organization");
const Page = require("../models/Page");
const Coordinator = require("../models/Coordinator");
const { sendComplaintEmail } = require("../utils/sendEmail");
const fs = require("fs");

// ==========================================
// DELETE TEMPORARY FILES
// ==========================================
const deleteTemporaryFiles = (files = []) => {
    for (const file of files) {
        try {
            if (file.path && fs.existsSync(file.path)) {
                fs.unlinkSync(file.path);
                console.log("Temporary file purged:", file.originalname);
            }
        } catch (error) {
            console.error("Temporary file purge failed:", error.message);
        }
    }
};

// ==========================================
// CREATE COMPLAINT (100% ANONYMOUS PUBLIC SUBMISSION)
// ==========================================
const createComplaint = async (req, res) => {
    const files = req.files || [];

    try {
        const {
            organizationId,
            pageId,
            title,
            description,
        } = req.body || {};

        if (!organizationId || !pageId || !title || !description) {
            deleteTemporaryFiles(files);
            return res.status(400).json({
                message: "Institute, department, title, and detailed description are required.",
                received: { organizationId, pageId, title, description },
            });
        }

        // 1. Find Organization (Institute)
        let organization = null;
        if (mongoose.Types.ObjectId.isValid(organizationId)) {
            organization = await Organization.findById(organizationId);
        }
        if (!organization) {
            organization = await Organization.findOne({ organizationId, isActive: { $ne: false } });
        }

        if (!organization || organization.isActive === false) {
            deleteTemporaryFiles(files);
            return res.status(404).json({
                message: "Selected college/institute was not found or is currently inactive.",
            });
        }

        // 2. Find Department (Page)
        let page = null;
        if (mongoose.Types.ObjectId.isValid(pageId)) {
            page = await Page.findOne({
                _id: pageId,
                organizationId: organization._id,
                isActive: { $ne: false },
            });
        }
        if (!page) {
            page = await Page.findOne({
                name: pageId,
                organizationId: organization._id,
                isActive: { $ne: false },
            });
        }

        if (!page) {
            deleteTemporaryFiles(files);
            return res.status(404).json({
                message: "Selected department is not available under this institute.",
            });
        }

        // 3. Find Assigned Active Coordinator
        let coordinator = null;
        if (page.assignedCoordinatorId) {
            coordinator = await Coordinator.findOne({
                _id: page.assignedCoordinatorId,
                organizationId: organization._id,
                isActive: { $ne: false },
            });
        }

        if (!coordinator) {
            coordinator = await Coordinator.findOne({
                pageId: page._id,
                organizationId: organization._id,
                isActive: { $ne: false },
            });
        }

        // Fallback: match by coordinatorEmail if set
        if (!coordinator && page.coordinatorEmail) {
            coordinator = await Coordinator.findOne({
                email: page.coordinatorEmail.toLowerCase().trim(),
                organizationId: organization._id,
                isActive: { $ne: false },
            });
        }

        // 4. Generate unique tracking ID (e.g. CMP-L83KJ2)
        const complaintId = "CMP-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 5).toUpperCase();

        // 5. Prepare Attachment Metadata
        const attachmentMetadata = files.map((file) => ({
            name: file.originalname,
            type: file.mimetype,
            size: file.size,
        }));

        // 6. Save Complaint
        const isUnassigned = !coordinator;
        const complaint = await Complaint.create({
            complaintId,
            organizationId: organization._id,
            pageId: page._id,
            coordinatorId: coordinator ? coordinator._id : null,
            title: title.trim(),
            description: description.trim(),
            attachments: attachmentMetadata,
            status: "Submitted",
            isUnassigned,
            notificationStatus: isUnassigned ? "unassigned" : "pending",
        });

        console.log(`Grievance ${complaintId} created. Coordinator assigned: ${coordinator ? coordinator.name : 'UNASSIGNED'}`);

        // 7. Dispatch Email Notification if coordinator assigned
        let emailSent = false;
        const frontendUrl = (process.env.FRONTEND_URL || "https://anonymous-grievance-management.vercel.app").replace(/\/+$/, "");
        if (coordinator && coordinator.email) {
            try {
                await sendComplaintEmail({
                    coordinatorEmail: coordinator.email,
                    organizationName: organization.name,
                    departmentName: page.name,
                    complaintId: complaint.complaintId,
                    title: complaint.title,
                    description: complaint.description,
                    files,
                    loginUrl: `${frontendUrl}/coordinator/login`,
                });
                emailSent = true;
                complaint.notificationStatus = "sent";
                complaint.notificationLog = `Dispatched to ${coordinator.email} on ${new Date().toISOString()}`;
                await complaint.save();
            } catch (emailError) {
                console.warn("Coordinator alert email failed:", emailError.message);
                complaint.notificationStatus = "failed";
                complaint.notificationLog = `Error: ${emailError.message}`;
                await complaint.save();
            }
        } else {
            console.log(`No active coordinator assigned for department "${page.name}". Grievance preserved for admin attention.`);
        }

        // 8. Delete Temporary Files
        deleteTemporaryFiles(files);

        // 9. Clean Public Response
        return res.status(201).json({
            message: "Grievance submitted successfully with 100% anonymity guarantee.",
            complaint: {
                complaintId: complaint.complaintId,
                _id: complaint._id,
                title: complaint.title,
                status: complaint.status,
                createdAt: complaint.createdAt,
                attachments: complaint.attachments,
                coordinatorId: complaint.coordinatorId,
                isUnassigned: complaint.isUnassigned,
                notificationStatus: complaint.notificationStatus,
            },
        });

    } catch (error) {
        deleteTemporaryFiles(files);
        console.error("Create complaint error:", error);
        return res.status(500).json({
            message: "An internal server error occurred while processing your grievance.",
            error: error.message,
        });
    }
};

// ==========================================
// GET COMPLAINT BY TRACKING CODE
// ==========================================
const getComplaintById = async (req, res) => {
    try {
        const { id } = req.params;

        let complaint = null;
        if (mongoose.Types.ObjectId.isValid(id)) {
            complaint = await Complaint.findById(id)
                .populate("organizationId", "name organizationId")
                .populate("pageId", "name");
        }
        if (!complaint) {
            complaint = await Complaint.findOne({ complaintId: id })
                .populate("organizationId", "name organizationId")
                .populate("pageId", "name");
        }

        if (!complaint) {
            return res.status(404).json({
                message: "No grievance found with the specified reference ID."
            });
        }

        // Return public-safe tracking details
        res.status(200).json({
            complaint: {
                complaintId: complaint.complaintId,
                title: complaint.title,
                description: complaint.description,
                status: complaint.status,
                rejectionReason: complaint.rejectionReason,
                createdAt: complaint.createdAt,
                updatedAt: complaint.updatedAt,
                attachments: complaint.attachments,
                organization: complaint.organizationId?.name,
                department: complaint.pageId?.name,
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

module.exports = {
    createComplaint,
    getComplaintById,
};