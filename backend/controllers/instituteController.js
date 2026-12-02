const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const Organization = require("../models/Organization");
const Page = require("../models/Page");
const Coordinator = require("../models/Coordinator");
const Complaint = require("../models/Complaint");
const { sendCoordinatorInvitationEmail } = require("../utils/sendEmail");

// ==========================================
// 1. REGISTER INSTITUTE
// ==========================================
const registerInstitute = async (req, res) => {
    try {
        const { name, email, password, contactPerson, contactPhone, address, description } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Institute name, official email, and password are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const existingOrg = await Organization.findOne({
            email: normalizedEmail
        });

        if (existingOrg) {
            return res.status(400).json({
                message: "An institute with this email address is already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const organizationId =
            "INST-" + Math.random().toString(36).substring(2, 8).toUpperCase();

        const organization = await Organization.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            organizationId,
            contactPerson: contactPerson ? contactPerson.trim() : "",
            contactPhone: contactPhone ? contactPhone.trim() : "",
            address: address ? address.trim() : "",
            description: description ? description.trim() : "",
            isActive: true,
        });

        const token = jwt.sign(
            {
                id: organization._id,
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
                address: organization.address,
                role: "institute",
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
// 2. LOGIN INSTITUTE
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

        if (!organization || !organization.password || !organization.isActive) {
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
                id: organization._id,
                organizationId: organization._id,
                instituteId: organization._id,
                email: organization.email,
                role: "institute",
            },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            organization: {
                id: organization._id,
                _id: organization._id,
                name: organization.name,
                email: organization.email,
                organizationId: organization.organizationId,
                address: organization.address,
                role: "institute",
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
// 3. GET LOGGED-IN INSTITUTE PROFILE & SUMMARY
// ==========================================
const getInstituteMe = async (req, res) => {
    try {
        const orgId = req.organizationId;
        const organization = req.organization;

        const totalDepts = await Page.countDocuments({ organizationId: orgId, isActive: { $ne: false } });
        const totalCoords = await Coordinator.countDocuments({ organizationId: orgId, isActive: { $ne: false } });
        
        const complaints = await Complaint.find({ organizationId: orgId });
        const totalComplaints = complaints.length;
        const pendingComplaints = complaints.filter(c => c.status === "Submitted" || c.status === "Pending" || c.status === "Under Review").length;
        const inProgressComplaints = complaints.filter(c => c.status === "In Progress").length;
        const resolvedComplaints = complaints.filter(c => c.status === "Resolved").length;
        const unassignedComplaints = complaints.filter(c => c.isUnassigned || !c.coordinatorId).length;

        return res.status(200).json({
            organization: {
                id: organization._id,
                _id: organization._id,
                name: organization.name,
                email: organization.email,
                organizationId: organization.organizationId,
                address: organization.address,
                phone: organization.contactPhone,
                description: organization.description,
            },
            statistics: {
                totalDepts,
                totalCoords,
                totalComplaints,
                pendingComplaints,
                inProgressComplaints,
                resolvedComplaints,
                unassignedComplaints,
            }
        });
    } catch (error) {
        console.error("Institute profile error:", error);
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// ==========================================
// 4. DEPARTMENTS MANAGEMENT
// ==========================================
const getDepartments = async (req, res) => {
    try {
        const orgId = req.organizationId;
        const departments = await Page.find({ organizationId: orgId, isActive: { $ne: false } })
            .populate("assignedCoordinatorId", "name employeeId email isActivated isActive")
            .sort({ createdAt: -1 });

        return res.status(200).json({ departments });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

const createDepartment = async (req, res) => {
    try {
        const orgId = req.organizationId;
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({ message: "Department name is required" });
        }

        const normalizedName = name.trim();

        // Check duplicate department name in this institute
        const existing = await Page.findOne({
            organizationId: orgId,
            name: { $regex: new RegExp(`^${normalizedName}$`, "i") },
            isActive: { $ne: false },
        });

        if (existing) {
            return res.status(400).json({ message: `Department "${normalizedName}" already exists in your institute.` });
        }

        const department = await Page.create({
            organizationId: orgId,
            name: normalizedName,
            isActive: true,
        });

        return res.status(201).json({
            message: "Department created successfully",
            department,
        });
    } catch (error) {
        console.error("Create department error:", error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

const deleteDepartment = async (req, res) => {
    try {
        const orgId = req.organizationId;
        const { departmentId } = req.params;

        const department = await Page.findOne({ _id: departmentId, organizationId: orgId });

        if (!department) {
            return res.status(404).json({ message: "Department not found in your institute" });
        }

        // Soft delete department
        department.isActive = false;
        await department.save();

        // Remove department from assigned coordinator
        await Coordinator.updateMany({ pageId: department._id }, { $set: { pageId: null } });

        return res.status(200).json({ message: "Department deactivated successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

// ==========================================
// 5. COORDINATORS MANAGEMENT
// ==========================================
const getCoordinators = async (req, res) => {
    try {
        const orgId = req.organizationId;
        const coordinators = await Coordinator.find({ organizationId: orgId, isActive: true })
            .select("-password -activationToken")
            .populate("pageId", "name")
            .sort({ createdAt: -1 });

        return res.status(200).json({ coordinators });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

const createCoordinator = async (req, res) => {
    try {
        const orgId = req.organizationId;
        const { name, email, employeeId, pageId, password, phone, designation } = req.body;

        if (!name || !email || !pageId) {
            return res.status(400).json({
                message: "Coordinator name, official email, and assigned department are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // Check if email already used globally
        const existingEmail = await Coordinator.findOne({ email: normalizedEmail });
        if (existingEmail) {
            return res.status(400).json({
                message: `Coordinator with email "${normalizedEmail}" is already registered`
            });
        }

        // Verify pageId belongs to this institute
        const department = await Page.findOne({ _id: pageId, organizationId: orgId, isActive: true });
        if (!department) {
            return res.status(404).json({
                message: "Assigned department not found in your institute"
            });
        }

        // Generate employeeId if not provided (e.g. EMP-1042)
        let finalEmpId = employeeId ? employeeId.trim().toUpperCase() : "";
        if (!finalEmpId) {
            finalEmpId = "EMP-" + Math.floor(1000 + Math.random() * 9000);
        }

        // Check unique employeeId in this organization
        const existingEmp = await Coordinator.findOne({ organizationId: orgId, employeeId: finalEmpId });
        if (existingEmp) {
            return res.status(400).json({
                message: `Employee ID "${finalEmpId}" is already assigned in your institute`
            });
        }

        let hashedPassword = null;
        let isActivated = false;
        let activationToken = null;
        let activationExpires = null;
        let tempPassword = "";

        if (password && password.trim().length >= 6) {
            hashedPassword = await bcrypt.hash(password.trim(), 10);
            isActivated = true;
            tempPassword = password.trim();
        } else {
            activationToken = crypto.randomBytes(24).toString("hex");
            activationExpires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
            tempPassword = "Coord@" + Math.floor(1000 + Math.random() * 9000);
            hashedPassword = await bcrypt.hash(tempPassword, 10);
        }

        const coordinator = await Coordinator.create({
            name: name.trim(),
            employeeId: finalEmpId,
            email: normalizedEmail,
            password: hashedPassword,
            organizationId: orgId,
            pageId: department._id,
            isActivated,
            activationToken,
            activationExpires,
            phone: phone ? phone.trim() : "",
            designation: designation ? designation.trim() : "Department Coordinator",
            isActive: true,
        });

        // Update Department assignment
        department.assignedCoordinatorId = coordinator._id;
        department.coordinatorEmail = coordinator.email;
        department.coordinatorName = coordinator.name;
        await department.save();

        // Send activation / welcome email
        const frontendUrl = (process.env.FRONTEND_URL || "https://anonymous-grievance-management.vercel.app").replace(/\/+$/, "");
        let emailSent = false;
        let emailWarning = null;
        try {
            await sendCoordinatorInvitationEmail({
                coordinatorEmail: coordinator.email,
                coordinatorName: coordinator.name,
                employeeId: coordinator.employeeId,
                organizationName: req.organization.name,
                departmentName: department.name,
                activationLink: activationToken
                    ? `${frontendUrl}/coordinator/activate?token=${activationToken}`
                    : null,
                initialPassword: tempPassword,
            });
            emailSent = true;
        } catch (mailErr) {
            emailWarning = mailErr.message;
            console.warn("Coordinator invitation email warning:", mailErr.message);
        }

        return res.status(201).json({
            message: "Coordinator account created successfully",
            emailSent,
            emailWarning,
            coordinator: {
                id: coordinator._id,
                _id: coordinator._id,
                name: coordinator.name,
                employeeId: coordinator.employeeId,
                email: coordinator.email,
                pageId: department._id,
                departmentName: department.name,
                isActivated: coordinator.isActivated,
                initialPassword: tempPassword,
            },
        });
    } catch (error) {
        console.error("Create coordinator error:", error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

const updateCoordinator = async (req, res) => {
    try {
        const orgId = req.organizationId;
        const { coordinatorId } = req.params;
        const { name, employeeId, pageId, isActive, phone, designation } = req.body;

        const coordinator = await Coordinator.findOne({ _id: coordinatorId, organizationId: orgId });
        if (!coordinator) {
            return res.status(404).json({ message: "Coordinator not found in your institute" });
        }

        if (name) coordinator.name = name.trim();
        if (employeeId) coordinator.employeeId = employeeId.trim().toUpperCase();
        if (typeof isActive === "boolean") coordinator.isActive = isActive;
        if (phone !== undefined) coordinator.phone = phone.trim();
        if (designation) coordinator.designation = designation.trim();

        if (pageId && pageId.toString() !== (coordinator.pageId ? coordinator.pageId.toString() : "")) {
            const newDept = await Page.findOne({ _id: pageId, organizationId: orgId, isActive: true });
            if (!newDept) {
                return res.status(404).json({ message: "Assigned department not found in your institute" });
            }
            coordinator.pageId = newDept._id;
            newDept.assignedCoordinatorId = coordinator._id;
            newDept.coordinatorEmail = coordinator.email;
            newDept.coordinatorName = coordinator.name;
            await newDept.save();
        }

        await coordinator.save();

        return res.status(200).json({
            message: "Coordinator updated successfully",
            coordinator: {
                id: coordinator._id,
                _id: coordinator._id,
                name: coordinator.name,
                employeeId: coordinator.employeeId,
                email: coordinator.email,
                pageId: coordinator.pageId,
                isActive: coordinator.isActive,
            }
        });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

// ==========================================
// 6. AUTHORIZED INSPECTION OF INDIVIDUAL COORDINATOR DASHBOARD
// ==========================================
const getAuthorizedCoordinatorDashboard = async (req, res) => {
    try {
        const orgId = req.organizationId;
        const { coordinatorId } = req.params;

        const coordinator = await Coordinator.findById(coordinatorId)
            .select("-password -activationToken")
            .populate("organizationId", "name organizationId")
            .populate("pageId", "name");

        if (!coordinator) {
            return res.status(404).json({ message: "Coordinator not found" });
        }

        // Strict cross-institute check
        if (coordinator.organizationId._id.toString() !== orgId.toString()) {
            return res.status(403).json({
                message: "Forbidden: You are not authorized to access coordinators from another institute."
            });
        }

        // Fetch grievances assigned to this coordinator
        const complaints = await Complaint.find({ coordinatorId: coordinator._id })
            .populate("pageId", "name")
            .sort({ createdAt: -1 });

        const total = complaints.length;
        const pending = complaints.filter(c => c.status === "Submitted" || c.status === "Pending" || c.status === "Under Review").length;
        const inProgress = complaints.filter(c => c.status === "In Progress").length;
        const resolved = complaints.filter(c => c.status === "Resolved").length;
        const rejected = complaints.filter(c => c.status === "Rejected").length;

        return res.status(200).json({
            coordinator,
            department: coordinator.pageId,
            complaints,
            statistics: { total, pending, inProgress, resolved, rejected }
        });
    } catch (error) {
        console.error("Authorized coordinator dashboard error:", error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

// ==========================================
// 7. INSTITUTE ALL GRIEVANCES OVERSIGHT
// ==========================================
const getInstituteGrievances = async (req, res) => {
    try {
        const orgId = req.organizationId;
        const { status, pageId, search } = req.query;

        let query = { organizationId: orgId };

        if (status && status !== "ALL") {
            query.status = status;
        }

        if (pageId && pageId !== "ALL" && mongoose.Types.ObjectId.isValid(pageId)) {
            query.pageId = pageId;
        }

        if (search && search.trim()) {
            const regex = new RegExp(search.trim(), "i");
            query.$or = [
                { complaintId: regex },
                { title: regex },
                { description: regex }
            ];
        }

        const complaints = await Complaint.find(query)
            .populate("pageId", "name")
            .populate("coordinatorId", "name employeeId email")
            .sort({ createdAt: -1 });

        return res.status(200).json({ complaints });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

// ==========================================
// 8. REASSIGN / ASSIGN GRIEVANCE COORDINATOR
// ==========================================
const assignGrievanceCoordinator = async (req, res) => {
    try {
        const orgId = req.organizationId;
        const { complaintId } = req.params;
        const { coordinatorId } = req.body;

        const complaint = await Complaint.findOne({ complaintId, organizationId: orgId });
        if (!complaint) {
            return res.status(404).json({ message: "Grievance not found in your institute" });
        }

        const coordinator = await Coordinator.findOne({ _id: coordinatorId, organizationId: orgId, isActive: true });
        if (!coordinator) {
            return res.status(404).json({ message: "Active coordinator not found in your institute" });
        }

        complaint.coordinatorId = coordinator._id;
        complaint.isUnassigned = false;
        await complaint.save();

        return res.status(200).json({
            message: "Coordinator successfully assigned to grievance",
            complaint,
        });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

module.exports = {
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
};
