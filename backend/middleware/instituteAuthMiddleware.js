const jwt = require("jsonwebtoken");
const Organization = require("../models/Organization");

const instituteAuthMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: "Institute authorization token is required"
            });
        }

        const token = authHeader.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : authHeader;

        if (!token) {
            return res.status(401).json({
                message: "Invalid authorization token"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const orgId = decoded.organizationId || decoded.instituteId || decoded.id || decoded.adminId;

        if (!orgId) {
            return res.status(401).json({
                message: "Invalid token payload: missing institute ID"
            });
        }

        const organization = await Organization.findById(orgId);

        if (!organization) {
            return res.status(401).json({
                message: "Institute not found or unauthorized"
            });
        }

        req.organization = organization;
        req.organizationId = organization._id;
        req.instituteId = organization._id;

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired institute token"
        });
    }
};

module.exports = instituteAuthMiddleware;
