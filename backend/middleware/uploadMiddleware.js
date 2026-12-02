const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ==========================================
// TEMP DIRECTORY
// ==========================================

const uploadDir = path.join(__dirname, "../temp");

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, {
        recursive: true,
    });
}

// ==========================================
// STORAGE
// ==========================================

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },

    filename: (req, file, cb) => {
        const uniqueName =
            `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`;

        cb(null, uniqueName);
    },
});

// ===============================
// ALLOWED FILE TYPES (IMAGE, AUDIO, VIDEO, DOCUMENTS)
// ===============================

const allowedMimeTypes = [
    // Images
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
    "image/gif",
    "image/svg+xml",
    "image/bmp",
    "image/tiff",

    // Videos
    "video/mp4",
    "video/webm",
    "video/quicktime",
    "video/x-matroska",
    "video/ogg",
    "video/avi",
    "video/x-msvideo",
    "video/3gpp",
    "video/mpeg",

    // Audio
    "audio/mpeg",
    "audio/mp3",
    "audio/wav",
    "audio/x-wav",
    "audio/mp4",
    "audio/m4a",
    "audio/x-m4a",
    "audio/aac",
    "audio/ogg",
    "audio/webm",
    "audio/flac",
    "audio/opus",

    // Documents
    "application/pdf",
    "text/plain",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];

const allowedExtensions = [
    // Images
    ".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".bmp", ".tiff",
    // Audio
    ".mp3", ".wav", ".m4a", ".aac", ".ogg", ".webm", ".flac", ".opus",
    // Video
    ".mp4", ".mov", ".mkv", ".avi", ".webm", ".3gp", ".mpeg",
    // Documents
    ".pdf", ".txt", ".doc", ".docx"
];

// ===============================
// FILE FILTER
// ===============================

const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const isMimeAllowed =
        allowedMimeTypes.includes(file.mimetype) ||
        file.mimetype.startsWith("image/") ||
        file.mimetype.startsWith("audio/") ||
        file.mimetype.startsWith("video/");
    const isExtAllowed = allowedExtensions.includes(ext);

    if (isMimeAllowed || isExtAllowed) {
        cb(null, true);
    } else {
        cb(
            new Error(
                `Unsupported file type (${file.mimetype || ext}). Supported: Images, Audio clips, Videos, Documents.`
            ),
            false
        );
    }
};

// ==========================================
// MULTER
// ==========================================

const upload = multer({
    storage,

    fileFilter,

    limits: {
        // 20 MB per file
        fileSize: 20 * 1024 * 1024,

        // Maximum 5 files
        files: 5,
    },
});

module.exports = upload;