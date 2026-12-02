const Complaint = require("../models/Complaint");
const Page = require("../models/Page");


// ==========================================
// OVERALL DASHBOARD
// ==========================================

const getOverallDashboard = async (req, res) => {

    try {

        // ------------------------------------------
        // Get all complaints
        // ------------------------------------------

        const complaints = await Complaint.find({})
            .sort({ createdAt: -1 });


        // ------------------------------------------
        // Overall statistics
        // ------------------------------------------

        const total = complaints.length;

        const pending = complaints.filter(
            complaint => complaint.status === "Pending"
        ).length;

        const inProgress = complaints.filter(
            complaint => complaint.status === "In Progress"
        ).length;

        const resolved = complaints.filter(
            complaint => complaint.status === "Resolved"
        ).length;


        // ------------------------------------------
        // Get all pages
        // ------------------------------------------

        const pages = await Page.find({
            isActive: true
        });


        // ------------------------------------------
        // Coordinator-wise statistics
        // ------------------------------------------

        const coordinatorMap = {};


        for (const page of pages) {

            const coordinatorEmail =
                page.coordinatorEmail;


            if (!coordinatorMap[coordinatorEmail]) {

                coordinatorMap[coordinatorEmail] = {

                    coordinatorEmail,

                    total: 0,

                    pending: 0,

                    inProgress: 0,

                    resolved: 0

                };

            }


            // Complaints belonging to this page

            const pageComplaints =
                complaints.filter(
                    complaint =>
                        complaint.pageId.toString() ===
                        page._id.toString()
                );


            coordinatorMap[coordinatorEmail].total +=
                pageComplaints.length;


            coordinatorMap[coordinatorEmail].pending +=
                pageComplaints.filter(
                    complaint =>
                        complaint.status === "Pending"
                ).length;


            coordinatorMap[coordinatorEmail].inProgress +=
                pageComplaints.filter(
                    complaint =>
                        complaint.status === "In Progress"
                ).length;


            coordinatorMap[coordinatorEmail].resolved +=
                pageComplaints.filter(
                    complaint =>
                        complaint.status === "Resolved"
                ).length;

        }


        // ------------------------------------------
        // Page-wise statistics
        // ------------------------------------------

        const pageStatistics = pages.map(page => {

            const pageComplaints =
                complaints.filter(
                    complaint =>
                        complaint.pageId.toString() ===
                        page._id.toString()
                );


            return {

                pageId: page._id,

                pageName: page.name,

                coordinatorEmail:
                    page.coordinatorEmail,

                total: pageComplaints.length,

                pending:
                    pageComplaints.filter(
                        complaint =>
                            complaint.status === "Pending"
                    ).length,

                inProgress:
                    pageComplaints.filter(
                        complaint =>
                            complaint.status === "In Progress"
                    ).length,

                resolved:
                    pageComplaints.filter(
                        complaint =>
                            complaint.status === "Resolved"
                    ).length

            };

        });


        // ------------------------------------------
        // Response
        // ------------------------------------------

        return res.status(200).json({

            message:
                "Overall dashboard fetched successfully",

            statistics: {

                total,

                pending,

                inProgress,

                resolved

            },

            coordinators:
                Object.values(coordinatorMap),

            pages:
                pageStatistics

        });


    } catch (error) {

        console.error(
            "Overall dashboard error:",
            error
        );


        return res.status(500).json({

            message: "Server error",

            error: error.message

        });

    }

};


module.exports = {
    getOverallDashboard
};