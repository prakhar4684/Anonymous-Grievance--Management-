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
// MIDDLEWARE & CORS
// ===============================
const defaultAllowedOrigins = [
    "https://anonymous-grievance-management.vercel.app",
    "http://localhost:3000",
    "http://localhost:3001",
    "http://localhost:5173",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
    "http://127.0.0.1:5173",
];

const envOrigins = [
    process.env.FRONTEND_URL,
    ...(process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(",") : []),
]
    .filter(Boolean)
    .map((url) => url.trim().replace(/\/+$/, ""));

const allowedOrigins = new Set([...defaultAllowedOrigins, ...envOrigins]);

const corsOptions = {
    origin(origin, callback) {
        // Allow requests without Origin header (e.g., server-to-server, Postman, curl)
        if (!origin) return callback(null, true);

        const normalizedOrigin = origin.replace(/\/+$/, "");
        const isVercelPreview = /^https:\/\/anonymous-grievance-management(-[a-z0-9-]+)?\.vercel\.app$/i.test(
            normalizedOrigin
        );

        if (allowedOrigins.has(normalizedOrigin) || isVercelPreview) {
            return callback(null, true);
        }

        return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept"],
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===============================
// DATABASE
// ===============================
connectDB();

// ===============================
// ROUTES
// ===============================
// Mount under both /api/* and /* so deployments work even if VITE_API_BASE_URL omits /api
const routeMounts = [
    ["/institute", instituteRoutes],
    ["/organizations", organizationRoutes],
    ["/coordinator", coordinatorRoutes],
    ["/complaints", complaintRoutes],
    ["/pages", pageRoutes],
    ["/admin", adminRoutes],
];

for (const [subPath, handler] of routeMounts) {
    app.use(`/api${subPath}`, handler);
    app.use(subPath, handler);
}

// Disable public overall dashboard per security requirements
const disableDashboard = (req, res) => {
    res.status(404).json({
        message: "Public global dashboard has been disabled to preserve institute confidentiality."
    });
};
app.use("/api/dashboard", disableDashboard);
app.use("/dashboard", disableDashboard);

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