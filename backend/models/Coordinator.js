const mongoose = require("mongoose");

const coordinatorSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        // Employee ID (e.g. EMP-1042)
        employeeId: {
            type: String,
            required: true,
            trim: true,
            index: true,
        },

        // Official Coordinator Email
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            index: true,
        },

        // Password hash (set upon activation or creation)
        password: {
            type: String,
            required: false,
        },

        // Associated Institute
        organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Organization",
            required: true,
            index: true,
        },

        // Primary Assigned Department
        pageId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Page",
            required: true,
            index: true,
        },

        // Account Activation flow
        isActivated: {
            type: Boolean,
            default: false,
        },

        activationToken: {
            type: String,
            default: null,
        },

        activationExpires: {
            type: Date,
            default: null,
        },

        // Active / Inactive status
        isActive: {
            type: Boolean,
            default: true,
            index: true,
        },

        phone: {
            type: String,
            trim: true,
            default: "",
        },

        designation: {
            type: String,
            trim: true,
            default: "Department Coordinator",
        },
    },
    {
        timestamps: true,
    }
);

// Compound index to ensure employeeId is unique within an organization
coordinatorSchema.index({ organizationId: 1, employeeId: 1 }, { unique: true });

module.exports = mongoose.model("Coordinator", coordinatorSchema);