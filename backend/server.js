const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const instituteRoutes = require("./routes/instituteRoutes");
const organizationRoutes = require("./routes/organizationRoutes");
const coordinatorRoutes = require("./routes/coordinatorRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const pageRoutes = require("./routes/pageRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

// ===============================
// MIDDLEWARE
// ===============================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===============================
// DATABASE
// ===============================
connectDB();

// ===============================
// ROUTES
// ===============================

// Institute Workspace & Management (Private)
app.use("/api/institute", instituteRoutes);

// Public Organization / Institute Listing (for complaint dropdowns)
app.use("/api/organizations", organizationRoutes);

// Coordinator Portal & Grievances (Private & Activation)
app.use("/api/coordinator", coordinatorRoutes);

// Anonymous Grievance Submission (100% Public)
app.use("/api/complaints", complaintRoutes);

// Legacy Admin & Pages Support
app.use("/api/pages", pageRoutes);
app.use("/api/admin", adminRoutes);

// Disable public overall dashboard per security requirements
app.use("/api/dashboard", (req, res) => {
    res.status(404).json({
        message: "Public global dashboard has been disabled to preserve institute confidentiality."
    });
});

// Health check
app.get("/", (req, res) => {
    res.json({
        message: "Anonymous Grievance Platform API is operational",
        version: "2.0",
    });
});

// ===============================
// GLOBAL ERROR HANDLING MIDDLEWARE
// ===============================
app.use((err, req, res, next) => {
    console.error("Express Error:", err.message);

    if (err.name === "MulterError") {
        if (err.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({ message: "File exceeds maximum permitted size (20MB)." });
        }
        if (err.code === "LIMIT_FILE_COUNT") {
            return res.status(400).json({ message: "Exceeded maximum allowed files (5 files)." });
        }
        return res.status(400).json({ message: `Upload error: ${err.message}` });
    }

    return res.status(err.status || 500).json({
        message: err.message || "An unexpected internal server error occurred.",
    });
});

// ===============================
// SERVER
// ===============================
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});