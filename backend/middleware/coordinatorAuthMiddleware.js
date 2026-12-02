const jwt = require("jsonwebtoken");
const Coordinator = require("../models/Coordinator");
const Complaint = require("../models/Complaint");
const Page = require("../models/Page");

const coordinatorAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: "Coordinator authorization token is required"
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
        const coordinatorId = decoded.coordinatorId || decoded.id;

        if (!coordinatorId) {
            return res.status(401).json({
                message: "Invalid coordinator token payload"
            });
        }

        const coordinator = await Coordinator.findById(coordinatorId)
            .populate("organizationId", "name organizationId")
            .populate("pageId", "name coordinatorEmail");

        if (!coordinator || !coordinator.isActive) {
            return res.status(401).json({
                message: "Coordinator account is inactive or not found"
            });
        }

        req.coordinator = coordinator;
        req.coordinatorId = coordinator._id;
        req.coordinatorEmail = coordinator.email;
        req.pageId = coordinator.pageId?._id;
        req.organizationId = coordinator.organizationId?._id;

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired coordinator token"
        });
    }
};

module.exports = coordinatorAuth;