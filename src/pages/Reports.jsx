import { useMemo } from "react";
import { Download, FileText } from "lucide-react";

import { useAppSelector } from "../app/hooks";
import { exportToCSV } from "../utils/exportCSV";

function Reports() {
  const students = useAppSelector((state) => state.students.students);
  const records = useAppSelector((state) => state.attendance.records);

  const reportData = useMemo(() => {
    return records.map((record) => {
      const student = students.find(
        (item) => item.id === record.studentId
      );

      return {
        Student: record.studentName || student?.name || "Unknown",
        "Student ID": student?.studentId || record.studentId,
        Department: student?.department || "",
        Semester: record.semester,
        Section: record.section,
        Subject: record.subject,
        Date: record.date,
        Status: record.status,
      };
    });
  }, [records, students]);

  const totalPresent = records.filter(
    (r) => r.status === "Present"
  ).length;

  const totalAbsent = records.filter(
    (r) => r.status === "Absent"
  ).length;

  const dailySummary = Object.values(
    records.reduce((result, record) => {
      if (!result[record.date]) {
        result[record.date] = {
          date: record.date,
          total: 0,
          present: 0,
          absent: 0,
        };
      }

      result[record.date].total += 1;

      if (record.status === "Present") {
        result[record.date].present += 1;
      }

      if (record.status === "Absent") {
        result[record.date].absent += 1;
      }

      return result;
    }, {})
  );

  return (
    <div className="page-content">
      <div className="page-intro">
        <div>
          <h2>Attendance Reports</h2>
          <p>Review attendance records and export academic reports.</p>
        </div>

        <button
          className="btn-primary"
          onClick={() =>
            exportToCSV(reportData, "campustrack-attendance-report.csv")
          }
        >
          <Download size={18} /> Export CSV
        </button>
      </div>

      <div className="report-summary-grid">
        <div className="report-card">
          <FileText size={23} />
          <span>Total Records</span>
          <strong>{records.length}</strong>
        </div>

        <div className="report-card">
          <FileText size={23} />
          <span>Present</span>
          <strong>{totalPresent}</strong>
        </div>

        <div className="report-card">
          <FileText size={23} />
          <span>Absent</span>
          <strong>{totalAbsent}</strong>
        </div>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Daily Attendance Summary</h3>
            <p>Attendance records grouped by date.</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Total Records</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Attendance Rate</th>
              </tr>
            </thead>

            <tbody>
              {dailySummary.map((item) => (
                <tr key={item.date}>
                  <td>{item.date}</td>
                  <td>{item.total}</td>
                  <td>{item.present}</td>
                  <td>{item.absent}</td>
                  <td>
                    {Math.round(
                      (item.present / item.total) * 100
                    )}%
                  </td>
                </tr>
              ))}

              {dailySummary.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-table">
                    No reports available yet. Mark attendance to generate reports.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Complete Attendance Records</h3>
            <p>All recorded student attendance entries.</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {reportData.map((record, index) => (
                <tr key={`${record["Student ID"]}-${record.Date}-${record.Subject}-${index}`}>
                  <td>
                    <strong>{record.Student}</strong>
                  </td>
                  <td>{record.Subject}</td>
                  <td>{record.Date}</td>
                  <td>{record.Status}</td>
                </tr>
              ))}

              {reportData.length === 0 && (
                <tr>
                  <td colSpan="4" className="empty-table">
                    No attendance records available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Reports;