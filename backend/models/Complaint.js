const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
    {
        complaintId: {
            type: String,
            required: true,
            unique: true,
            index: true,
        },

        // Associated Institute
        organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Organization",
            required: true,
            index: true,
        },

        // Associated Department
        pageId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Page",
            required: true,
            index: true,
        },

        // Responsible Coordinator (null if unassigned)
        coordinatorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Coordinator",
            default: null,
            index: true,
        },

        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
            trim: true,
        },

        // Metadata for evidence attachments
        attachments: [
            {
                name: {
                    type: String,
                    required: true,
                },
                type: {
                    type: String,
                    required: true,
                },
                size: {
                    type: Number,
                    required: true,
                },
            },
        ],

        // Lifecycle Status
        status: {
            type: String,
            enum: [
                "Submitted",
                "Under Review",
                "In Progress",
                "Resolved",
                "Rejected",
                // Backward compatibility alias:
                "Pending"
            ],
            default: "Submitted",
            index: true,
        },

        // Rejection reason if status is 'Rejected'
        rejectionReason: {
            type: String,
            trim: true,
            default: "",
        },

        // Flag if no active coordinator was found for the department
        isUnassigned: {
            type: Boolean,
            default: false,
            index: true,
        },

        // Transactional notification tracking
        notificationStatus: {
            type: String,
            enum: ["sent", "failed", "unassigned", "pending"],
            default: "pending",
        },

        notificationLog: {
            type: String,
            default: "",
        },

        // Internal audit remarks between institute admin & coordinator
        internalRemarks: [
            {
                author: { type: String },
                role: { type: String, enum: ["institute", "coordinator"] },
                text: { type: String, required: true },
                createdAt: { type: Date, default: Date.now },
            },
        ],
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Complaint", complaintSchema);