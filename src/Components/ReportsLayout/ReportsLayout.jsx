import React from "react";
import "./ReportsLayout.css";

const reports = [
    { serialNumber: 1, doctorName: "Dr. John Doe", doctorSpeciality: "Cardiology" },
    { serialNumber: 2, doctorName: "Dr. Jane Smith", doctorSpeciality: "Dermatology" },
];

const ReportsLayout = () => {
    return (
        <div className="reports-page">
            <h1>Reports</h1>
            <table className="reports-table">
                <thead>
                    <tr>
                        <th>Serial Number</th>
                        <th>Doctor Name</th>
                        <th>Doctor Speciality</th>
                        <th>View Report</th>
                        <th>Download Report</th>
                    </tr>
                </thead>
                <tbody>
                    {reports.map((item) => (
                        <tr key={item.serialNumber}>
                            <td>{item.serialNumber}</td>
                            <td>{item.doctorName}</td>
                            <td>{item.doctorSpeciality}</td>
                            <td>

                                <a
                                    className="report-btn"
                                    href="/patient_report.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    View Report
                                </a>
                            </td>
                            <td>

                                <a
                                    className="report-btn"
                                    href="/patient_report.pdf"
                                    download="patient_report.pdf"
                                >
                                    Download Report
                                </a>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ReportsLayout;