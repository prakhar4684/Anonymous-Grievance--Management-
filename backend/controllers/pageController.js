const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Page = require("../models/Page");
const Organization = require("../models/Organization");
const Coordinator = require("../models/Coordinator");

const createPage = async (req, res) => {
    try {
        const {
            organizationId: inputOrgId,
            name,
            coordinatorEmail,
            coordinatorName,
            coordinatorPassword
        } = req.body;

        const organizationId = inputOrgId || req.organizationId || req.instituteId;

        if (!organizationId || !name || !coordinatorEmail) {
            return res.status(400).json({
                message: "Organization ID, department name, and coordinator email are required"
            });
        }

        let organization = null;
        if (mongoose.Types.ObjectId.isValid(organizationId)) {
            organization = await Organization.findById(organizationId);
        }
        if (!organization) {
            organization = await Organization.findOne({ organizationId });
        }

        if (!organization) {
            return res.status(404).json({
                message: "Organization / Institute not found"
            });
        }

        // Verify institute ownership if logged in as institute
        if (req.organizationId && organization._id.toString() !== req.organizationId.toString()) {
            return res.status(403).json({
                message: "You can only add departments to your own institute"
            });
        }

        const normalizedEmail = coordinatorEmail.toLowerCase().trim();

        // Create department page
        const page = await Page.create({
            organizationId: organization._id,
            name: name.trim(),
            coordinatorEmail: normalizedEmail,
            coordinatorName: coordinatorName ? coordinatorName.trim() : name.trim() + " Coordinator",
        });

        // If coordinator password is provided, create / update Coordinator account
        let coordinatorAccount = null;
        const passToHash = coordinatorPassword || "Coordinator@123";
        const hashedPassword = await bcrypt.hash(passToHash, 10);

        coordinatorAccount = await Coordinator.findOneAndUpdate(
            { email: normalizedEmail },
            {
                name: coordinatorName ? coordinatorName.trim() : name.trim() + " Coordinator",
                email: normalizedEmail,
                password: hashedPassword,
                organizationId: organization._id,
                pageId: page._id,
                isActive: true,
            },
            { upsert: true, new: true }
        ).select("-password");

        res.status(201).json({
            message: "Department page created successfully",
            page,
            coordinator: coordinatorAccount,
        });

    } catch (error) {
        console.error("Create page error:", error);
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


const getPages = async (req, res) => {
    try {
        const { organizationId } = req.query;
        let query = { isActive: true };

        if (organizationId) {
            let organization = null;
            if (mongoose.Types.ObjectId.isValid(organizationId)) {
                organization = await Organization.findById(organizationId);
            }
            if (!organization) {
                organization = await Organization.findOne({ organizationId });
            }

            if (organization) {
                query.organizationId = organization._id;
            } else if (mongoose.Types.ObjectId.isValid(organizationId)) {
                query.organizationId = organizationId;
            }
        }

        const pages = await Page.find(query).sort({ createdAt: -1 });

        res.status(200).json({
            pages
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


const getPageById = async (req, res) => {
    try {
        const { pageId } = req.params;

        const page = await Page.findById(pageId).populate("organizationId", "name organizationId");

        if (!page) {
            return res.status(404).json({
                message: "Page not found"
            });
        }

        res.status(200).json({
            page
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


const deletePage = async (req, res) => {
    try {
        const { pageId } = req.params;

        if (!pageId) {
            return res.status(400).json({
                message: "Page ID is required"
            });
        }

        let page = null;
        if (mongoose.Types.ObjectId.isValid(pageId)) {
            page = await Page.findById(pageId);
        }
        if (!page) {
            page = await Page.findOne({ _id: pageId });
        }

        if (!page) {
            return res.status(404).json({
                message: "Department page not found"
            });
        }

        // Delete page and remove coordinator
        await Page.findByIdAndDelete(page._id);
        await Coordinator.deleteMany({ pageId: page._id });

        res.status(200).json({
            message: "Department page deleted successfully",
            pageId: page._id
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


module.exports = {
    createPage,
    getPages,
    getPageById,
    deletePage
};
