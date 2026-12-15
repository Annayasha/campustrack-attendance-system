import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { useAppSelector } from "../app/hooks";
import { selectAttendanceByStudent } from "../features/attendance/attendanceSelectors";

function Analytics() {
  const students = useAppSelector((state) => state.students.students);
  const attendance = useAppSelector((state) => state.attendance.records);
  const threshold = useAppSelector(
    (state) => state.settings.attendanceThreshold
  );

  const studentSummary = useAppSelector(selectAttendanceByStudent);

  const summary = useMemo(() => {
    return students.map((student) => {
      const data = studentSummary[student.id] || {
        total: 0,
        present: 0,
        absent: 0,
        internship: 0,
        engagement: 0,
      };

      const percentage = data.total
        ? Math.round((data.present / data.total) * 100)
        : 0;

      return {
        ...student,
        ...data,
        percentage,
      };
    });
  }, [students, studentSummary]);

  const lowAttendance = summary.filter(
    (student) =>
      student.total > 0 && student.percentage < threshold
  );

  const statusData = [
    {
      name: "Present",
      value: attendance.filter((r) => r.status === "Present").length,
    },
    {
      name: "Absent",
      value: attendance.filter((r) => r.status === "Absent").length,
    },
    {
      name: "Internship",
      value: attendance.filter(
        (r) => r.status === "Internship Placed"
      ).length,
    },
    {
      name: "Engagement",
      value: attendance.filter(
        (r) => r.status === "Official Engagement"
      ).length,
    },
  ].filter((item) => item.value > 0);

  const COLORS = ["#4C9676", "#D87845", "#D4AD68", "#647D9B"];

  return (
    <div className="page-content">
      <div className="page-intro">
        <div>
          <h2>Attendance Analytics</h2>
          <p>Explore attendance patterns and student performance.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Attendance by Student</h3>
              <p>Individual attendance percentages</p>
            </div>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summary.slice(0, 10)}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="studentId" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar
                  dataKey="percentage"
                  fill="#4C9676"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Attendance Breakdown</h3>
              <p>Distribution by status</p>
            </div>
          </div>

          <div className="chart-container">
            {statusData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={4}
                  >
                    {statusData.map((item, index) => (
                      <Cell key={item.name} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="chart-empty">
                <p>No attendance records available.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Student Attendance Performance</h3>
            <p>Students below the configured attendance threshold: {threshold}%</p>
          </div>

          <span className="warning-tag">
            {lowAttendance.length} Low Attendance
          </span>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Total Classes</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Attendance %</th>
                <th>Performance</th>
              </tr>
            </thead>

            <tbody>
              {summary.map((student) => (
                <tr key={student.id}>
                  <td>
                    <strong>{student.name}</strong>
                  </td>

                  <td>{student.total}</td>
                  <td>{student.present}</td>
                  <td>{student.absent}</td>
                  <td>
                    <strong>{student.percentage}%</strong>
                  </td>

                  <td>
                    <span
                      className={
                        student.total > 0 &&
                        student.percentage < threshold
                          ? "status-badge status-absent"
                          : "status-badge status-present"
                      }
                    >
                      {student.total === 0
                        ? "No Data"
                        : student.percentage < threshold
                          ? "Low Attendance"
                          : "Good"}
                    </span>
                  </td>
                </tr>
              ))}

              {summary.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-table">
                    No students found.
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

export default Analytics;