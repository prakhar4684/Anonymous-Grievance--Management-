const jwt = require("jsonwebtoken");
const Organization = require("../models/Organization");
const Coordinator = require("../models/Coordinator");

/**
 * Primary Authentication Middleware
 * Extracts and verifies JWT from Bearer Authorization header.
 * Sets `req.user` with role and identifiers.
 */
const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: "Authentication token is required"
            });
        }

        const token = authHeader.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : authHeader;

        if (!token) {
            return res.status(401).json({
                message: "Malformed authorization token"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;

        // Populate institute or coordinator details
        if (decoded.role === "institute") {
            const orgId = decoded.organizationId || decoded.instituteId || decoded.id;
            const org = await Organization.findById(orgId).select("-password");

            if (!org || !org.isActive) {
                return res.status(401).json({
                    message: "Institute account not found or deactivated"
                });
            }

            req.organization = org;
            req.organizationId = org._id;
            req.instituteId = org._id;
        } else if (decoded.role === "coordinator") {
            const coordId = decoded.coordinatorId || decoded.id;
            const coord = await Coordinator.findById(coordId)
                .select("-password")
                .populate("organizationId", "name organizationId")
                .populate("pageId", "name coordinatorEmail");

            if (!coord || !coord.isActive) {
                return res.status(401).json({
                    message: "Coordinator account not found or deactivated"
                });
            }

            req.coordinator = coord;
            req.coordinatorId = coord._id;
            req.coordinatorEmail = coord.email;
            req.organizationId = coord.organizationId?._id;
            req.pageId = coord.pageId?._id;
        } else if (decoded.adminId) {
            // Legacy admin fallback
            req.adminId = decoded.adminId;
        }

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid, expired, or tampered authorization token"
        });
    }
};

/**
 * Role-Based Access Control (RBAC) Guard
 * @param {Array<string>} roles - e.g. ['institute'], ['coordinator'], ['institute', 'coordinator']
 */
const requireRole = (roles = []) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(401).json({
                message: "Unauthorized: Missing authentication context"
            });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: `Forbidden: Access restricted to [${roles.join(", ")}] roles only.`
            });
        }

        next();
    };
};

const authMiddleware = authenticate;
authMiddleware.authenticate = authenticate;
authMiddleware.requireRole = requireRole;

module.exports = authMiddleware;
module.exports.authenticate = authenticate;
module.exports.requireRole = requireRole;