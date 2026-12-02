const express = require("express");

const {
    createPage,
    getPages,
    getPageById,
    deletePage
} = require("../controllers/pageController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getPages);
router.get("/:pageId", getPageById);
router.post("/create", authMiddleware, createPage);
router.delete("/:pageId", authMiddleware, deletePage);

module.exports = router;
