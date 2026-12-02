const { BrevoClient } = require("@getbrevo/brevo");
const fs = require("fs");
const path = require("path");

// ==========================================
// BREVO CLIENT
// ==========================================
const brevo = new BrevoClient({
    apiKey: process.env.BREVO_API_KEY,
});

const getSender = () => ({
    name: process.env.BREVO_SENDER_NAME || "Grievance Platform",
    email: process.env.BREVO_SENDER_EMAIL || "praakharshukla4004@gmail.com",
});

// Helper to format file sizes for email
const formatBytes = (bytes) => {
    if (!bytes || bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
};

// Helper to get media category icon and label
const getMediaMeta = (filename = "", mimetype = "") => {
    const ext = path.extname(filename).toLowerCase();
    if (mimetype.startsWith("image/") || [".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(ext)) {
        return { label: "Image", icon: "📸", color: "#0284c7", bg: "#e0f2fe" };
    }
    if (mimetype.startsWith("video/") || [".mp4", ".mov", ".webm", ".mkv"].includes(ext)) {
        return { label: "Video", icon: "🎥", color: "#0d9488", bg: "#ccfbf1" };
    }
    if (mimetype.startsWith("audio/") || [".mp3", ".wav", ".m4a", ".aac", ".ogg"].includes(ext)) {
        return { label: "Audio", icon: "🎵", color: "#d97706", bg: "#fef3c7" };
    }
    return { label: "Document", icon: "📄", color: "#475569", bg: "#f1f5f9" };
};

const FRONTEND_URL = (process.env.FRONTEND_URL || "https://anonymous-grievance-management.vercel.app").replace(/\/+$/, "");

// ==========================================
// SEND COMPLAINT NOTIFICATION EMAIL TO COORDINATOR
// ==========================================
const sendComplaintEmail = async ({
    coordinatorEmail,
    organizationName = "Educational Institute",
    departmentName = "General Department",
    complaintId,
    title,
    description,
    files = [],
    loginUrl = `${FRONTEND_URL}/coordinator/login`,
}) => {
    try {
        const attachments = [];
        const fileListHtmlItems = [];

        for (const file of files) {
            if (!file.path || !fs.existsSync(file.path)) {
                continue;
            }

            const fileContent = fs.readFileSync(file.path).toString("base64");
            attachments.push({
                name: file.originalname,
                content: fileContent,
            });

            const meta = getMediaMeta(file.originalname, file.mimetype);
            fileListHtmlItems.push(`
                <li style="margin-bottom:8px; padding:10px; background:${meta.bg}; border-radius:8px; display:flex; align-items:center; justify-content:space-between;">
                    <span style="font-size:13px; font-weight:600; color:#1e293b;">
                        ${meta.icon} ${file.originalname}
                    </span>
                    <span style="font-size:11px; font-weight:bold; color:${meta.color}; margin-left:12px;">
                        ${meta.label} (${formatBytes(file.size)})
                    </span>
                </li>
            `);
        }

        const emailData = {
            sender: getSender(),
            to: [{ email: coordinatorEmail }],
            subject: `[New Grievance Alert] ${complaintId} • ${departmentName} • ${title}`,
            htmlContent: `
<!DOCTYPE html>
<html>
<body style="margin:0; padding:0; background:#f4f6f8; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
<div style="max-width:650px; margin:30px auto; background:#ffffff; border-radius:16px; overflow:hidden; border:1px solid #e2e8f0; box-shadow:0 4px 6px -1px rgba(0, 0, 0, 0.05);">

    <div style="background:#224248; padding:28px 32px; color:white;">
        <div style="font-size:11px; font-weight:bold; color:#44A1A4; letter-spacing:1.5px; text-transform:uppercase;">
            ${organizationName} • Grievance Platform
        </div>
        <h1 style="margin:10px 0 0; font-size:22px; font-weight:800; line-height:1.3;">
            New Grievance Assigned
        </h1>
        <p style="margin:6px 0 0; color:#d7eff1; font-size:13px;">
            Department / Category: <strong>${departmentName}</strong>
        </p>
    </div>

    <div style="padding:28px 32px;">
        <div style="display:inline-block; background:#fff7ed; color:#c2410c; border:1px solid #ffedd5; padding:6px 14px; border-radius:20px; font-size:12px; font-weight:bold;">
            ● STATUS: SUBMITTED (PENDING YOUR REVIEW)
        </div>

        <h2 style="color:#0f172a; margin:18px 0 12px; font-size:20px; font-weight:700;">
            ${title}
        </h2>

        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:14px 18px; margin-bottom:20px;">
            <div style="font-size:11px; color:#64748b; font-weight:600; text-transform:uppercase; margin-bottom:4px;">
                Tracking ID
            </div>
            <div style="font-size:15px; font-weight:bold; color:#224248; font-family:monospace;">
                ${complaintId}
            </div>
        </div>

        <div style="font-size:12px; font-weight:bold; color:#475569; text-transform:uppercase; margin-bottom:8px;">
            Grievance Description
        </div>
        <div style="background:#f8fafc; border-left:4px solid #44A1A4; padding:16px; border-radius:8px; line-height:1.7; color:#334155; font-size:14px; white-space:pre-wrap;">${description}</div>

        ${
            attachments.length > 0
                ? `
                <div style="margin-top:24px; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:12px; padding:18px;">
                    <div style="color:#166534; font-weight:bold; font-size:14px; margin-bottom:8px;">
                        📎 Evidence Attachments Included (${attachments.length})
                    </div>
                    <ul style="list-style:none; margin:0; padding:0;">
                        ${fileListHtmlItems.join("")}
                    </ul>
                </div>
                `
                : ''
        }

        <div style="margin-top:28px; text-align:center;">
            <a href="${loginUrl}" style="display:inline-block; background:#44A1A4; color:#ffffff; font-weight:bold; font-size:14px; padding:12px 28px; border-radius:10px; text-decoration:none; box-shadow:0 2px 4px rgba(68,161,164,0.3);">
                Sign In to Coordinator Portal
            </a>
        </div>

        <div style="margin-top:24px; background:#eff6ff; border:1px solid #bfdbfe; border-radius:12px; padding:16px;">
            <strong style="color:#1e40af; font-size:13px;">
                🔒 100% Anonymous Submission
            </strong>
            <p style="margin:6px 0 0; font-size:12px; color:#3b82f6; line-height:1.5;">
                The submitter's identity has been kept strictly confidential. Please review and manage the lifecycle status in your coordinator portal.
            </p>
        </div>
    </div>

    <div style="padding:20px 32px; background:#f8fafc; border-top:1px solid #e2e8f0; font-size:12px; color:#64748b; text-align:center;">
        Automated alert dispatched to <strong>${coordinatorEmail}</strong>.<br>
        Please address this grievance confidentially.
    </div>

</div>
</body>
</html>
            `,
        };

        if (attachments.length > 0) {
            emailData.attachment = attachments;
        }

        const response = await brevo.transactionalEmails.sendTransacEmail(emailData);
        console.log(`Email successfully dispatched to coordinator: ${coordinatorEmail}`);
        return response;
    } catch (error) {
        console.error("Brevo email dispatch failed:", error.message);
        throw error;
    }
};

// ==========================================
// SEND COORDINATOR INVITATION / ACTIVATION EMAIL
// ==========================================
const sendCoordinatorInvitationEmail = async ({
    coordinatorEmail,
    coordinatorName,
    employeeId,
    organizationName,
    departmentName,
    activationLink,
    initialPassword,
}) => {
    try {
        const emailData = {
            sender: getSender(),
            to: [{ email: coordinatorEmail }],
            subject: `[Coordinator Account] Welcome to ${organizationName} Grievance Portal`,
            htmlContent: `
<!DOCTYPE html>
<html>
<body style="margin:0; padding:0; background:#f4f6f8; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
<div style="max-width:600px; margin:30px auto; background:#ffffff; border-radius:16px; overflow:hidden; border:1px solid #e2e8f0;">

    <div style="background:#224248; padding:28px 32px; color:white;">
        <h1 style="margin:0; font-size:20px; font-weight:800;">
            Coordinator Account Created
        </h1>
        <p style="margin:6px 0 0; color:#d7eff1; font-size:13px;">
            ${organizationName} Grievance Redressal Management
        </p>
    </div>

    <div style="padding:28px 32px; color:#334155; font-size:14px; line-height:1.6;">
        <p>Dear <strong>${coordinatorName}</strong>,</p>
        <p>You have been assigned as a <strong>Department Coordinator</strong> for <strong>${departmentName}</strong> at <strong>${organizationName}</strong>.</p>

        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:16px 20px; margin:20px 0;">
            <div style="font-size:12px; color:#64748b; margin-bottom:4px;">Official Employee ID</div>
            <div style="font-size:16px; font-weight:bold; color:#224248; font-family:monospace; margin-bottom:12px;">${employeeId}</div>
            
            <div style="font-size:12px; color:#64748b; margin-bottom:4px;">Login Email</div>
            <div style="font-size:14px; font-weight:bold; color:#224248; margin-bottom:12px;">${coordinatorEmail}</div>

            ${
                initialPassword
                    ? `
                    <div style="font-size:12px; color:#64748b; margin-bottom:4px;">Temporary Password</div>
                    <div style="font-size:14px; font-weight:bold; color:#c2410c; font-family:monospace;">${initialPassword}</div>
                    `
                    : ''
            }
        </div>

        ${
            activationLink
                ? `
                <div style="text-align:center; margin:24px 0;">
                    <a href="${activationLink}" style="display:inline-block; background:#44A1A4; color:#ffffff; font-weight:bold; font-size:14px; padding:12px 28px; border-radius:10px; text-decoration:none;">
                        Activate Account & Set Password
                    </a>
                </div>
                `
                : `
                <div style="text-align:center; margin:24px 0;">
                    <a href="${FRONTEND_URL}/coordinator/login" style="display:inline-block; background:#44A1A4; color:#ffffff; font-weight:bold; font-size:14px; padding:12px 28px; border-radius:10px; text-decoration:none;">
                        Sign In to Coordinator Portal
                    </a>
                </div>
                `
        }

        <p style="font-size:12px; color:#64748b; margin-top:24px;">
            As a coordinator, you will receive real-time email notifications whenever a student logs a grievance for ${departmentName}.
        </p>
    </div>

    <div style="padding:16px 32px; background:#f8fafc; border-top:1px solid #e2e8f0; font-size:12px; color:#94a3b8; text-align:center;">
        Sent securely by ${organizationName} Grievance Redressal System.
    </div>

</div>
</body>
</html>
            `,
        };

        const response = await brevo.transactionalEmails.sendTransacEmail(emailData);
        return response;
    } catch (error) {
        console.error("Coordinator invitation email failed:", error.message);
        throw error;
    }
};

module.exports = {
    sendComplaintEmail,
    sendCoordinatorInvitationEmail,
};