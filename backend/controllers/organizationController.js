const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Organization = require("../models/Organization");
const Page = require("../models/Page");
const Complaint = require("../models/Complaint");
const Coordinator = require("../models/Coordinator");

// ==========================================
// REGISTER AS INSTITUTE
// ==========================================
const registerInstitute = async (req, res) => {
    try {
        const { name, email, password, description, contactPhone, address } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Institute name, email, and password are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const existingOrg = await Organization.findOne({
            email: normalizedEmail
        });

        if (existingOrg) {
            return res.status(400).json({
                message: "An institute with this email is already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const organizationId =
            "ORG-" + Math.random().toString(36).substring(2, 8).toUpperCase();

        const organization = await Organization.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            organizationId,
            description: description ? description.trim() : "",
            contactPhone: contactPhone ? contactPhone.trim() : "",
            address: address ? address.trim() : "",
        });

        const token = jwt.sign(
            {
                organizationId: organization._id,
                instituteId: organization._id,
                email: organization.email,
                role: "institute",
            },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(201).json({
            message: "Institute registered successfully",
            token,
            organization: {
                id: organization._id,
                _id: organization._id,
                name: organization.name,
                email: organization.email,
                organizationId: organization.organizationId,
                description: organization.description,
            },
        });
    } catch (error) {
        console.error("Register institute error:", error);
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// ==========================================
// LOGIN AS INSTITUTE
// ==========================================
const loginInstitute = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const organization = await Organization.findOne({ email: normalizedEmail });

        if (!organization || !organization.password) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, organization.password);
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                organizationId: organization._id,
                instituteId: organization._id,
                email: organization.email,
                role: "institute",
            },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            message: "Institute login successful",
            token,
            organization: {
                id: organization._id,
                _id: organization._id,
                name: organization.name,
                email: organization.email,
                organizationId: organization.organizationId,
                description: organization.description,
            },
        });
    } catch (error) {
        console.error("Login institute error:", error);
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// ==========================================
// GET LOGGED-IN INSTITUTE PROFILE & DASHBOARD
// ==========================================
const getInstituteDashboard = async (req, res) => {
    try {
        const orgId = req.organizationId;
        const organization = await Organization.findById(orgId).select("-password");

        if (!organization) {
            return res.status(404).json({
                message: "Institute not found"
            });
        }

        // Get all department pages of this institute
        const pages = await Page.find({ organizationId: orgId, isActive: true }).sort({ createdAt: -1 });
        const pageIds = pages.map((p) => p._id);

        // Get coordinators belonging to this institute
        const coordinators = await Coordinator.find({ organizationId: orgId, isActive: true })
            .select("-password")
            .populate("pageId", "name");

        // Get complaints belonging to this institute
        const complaints = await Complaint.find({
            $or: [
                { organizationId: orgId },
                { pageId: { $in: pageIds } }
            ]
        }).sort({ createdAt: -1 });

        const total = complaints.length;
        const pending = complaints.filter((c) => c.status === "Pending").length;
        const inProgress = complaints.filter((c) => c.status === "In Progress").length;
        const resolved = complaints.filter((c) => c.status === "Resolved").length;

        return res.status(200).json({
            organization,
            pages,
            coordinators,
            complaints,
            statistics: {
                total,
                pending,
                inProgress,
                resolved,
            },
        });
    } catch (error) {
        console.error("Institute dashboard error:", error);
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// ==========================================
// CREATE ORGANIZATION (Admin legacy or institute)
// ==========================================
const createOrganization = async (req, res) => {
    try {
        const { name, email, password, description } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "Organization name is required"
            });
        }

        const organizationId =
            "ORG-" + Math.random().toString(36).substring(2, 8).toUpperCase();

        const orgPayload = {
            name: name.trim(),
            organizationId,
            description: description || "",
            createdBy: req.adminId || req.organizationId || null,
        };

        if (email) {
            orgPayload.email = email.toLowerCase().trim();
        }
        if (password) {
            orgPayload.password = await bcrypt.hash(password, 10);
        }

        const organization = await Organization.create(orgPayload);

        res.status(201).json({
            message: "Organization created successfully",
            organization
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// ==========================================
// GET ALL ORGANIZATIONS (PUBLIC FOR /submit)
// ==========================================
const getOrganizations = async (req, res) => {
    try {
        const organizations = await Organization.find({}).select("-password").sort({ createdAt: -1 });

        res.status(200).json({
            organizations
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// ==========================================
// GET SINGLE ORGANIZATION DETAILS (PUBLIC)
// ==========================================
const getOrganization = async (req, res) => {
    try {
        const { organizationId } = req.params;

        let organization = null;
        if (mongoose.Types.ObjectId.isValid(organizationId)) {
            organization = await Organization.findById(organizationId).select("-password");
        }
        if (!organization) {
            organization = await Organization.findOne({
                organizationId
            }).select("-password");
        }

        if (!organization) {
            return res.status(404).json({
                message: "Organization not found"
            });
        }

        const pages = await Page.find({
            organizationId: organization._id,
            isActive: true
        }).select("_id name coordinatorEmail coordinatorName isActive");

        res.status(200).json({
            organization: {
                id: organization._id,
                _id: organization._id,
                name: organization.name,
                email: organization.email,
                organizationId: organization.organizationId,
                description: organization.description,
                pages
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
    registerInstitute,
    loginInstitute,
    getInstituteDashboard,
    createOrganization,
    getOrganizations,
    getOrganization
};
