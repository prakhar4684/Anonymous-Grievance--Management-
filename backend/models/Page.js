const mongoose = require("mongoose");

const pageSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    coordinatorEmail: {
      type: String,
      lowercase: true,
      trim: true,
      default: "",
    },

    coordinatorName: {
      type: String,
      trim: true,
      default: "",
    },

    assignedCoordinatorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Coordinator",
      default: null,
      index: true,
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to prevent duplicate department names in the same organization
pageSchema.index({ organizationId: 1, name: 1 }, { unique: true });

module.exports = mongoose.model("Page", pageSchema);