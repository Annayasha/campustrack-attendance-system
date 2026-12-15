function AttendanceTable({ records, onStatusChange }) {
  const statuses = [
    "Present",
    "Absent",
    "Internship Placed",
    "Official Engagement",
  ];

  const statusClass = (status) => {
    if (status === "Present") return "status-present";
    if (status === "Absent") return "status-absent";
    if (status === "Internship Placed") return "status-internship";
    return "status-engagement";
  };

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Student ID</th>
            <th>Department</th>
            <th>Attendance Status</th>
          </tr>
        </thead>

        <tbody>
          {records.length === 0 ? (
            <tr>
              <td colSpan="4" className="empty-table">
                No students found for this class.
              </td>
            </tr>
          ) : (
            records.map((student) => (
              <tr key={student.id}>
                <td>
                  <div className="student-cell">
                    <div className="table-avatar">
                      {student.name.charAt(0)}
                    </div>

                    <div>
                      <strong>{student.name}</strong>
                      <span>{student.email}</span>
                    </div>
                  </div>
                </td>

                <td>{student.studentId}</td>
                <td>{student.department}</td>

                <td>
                  <select
                    className={`status-select ${statusClass(
                      student.attendanceStatus || ""
                    )}`}
                    value={student.attendanceStatus || ""}
                    onChange={(event) =>
                      onStatusChange(student.id, event.target.value)
                    }
                  >
                    <option value="">Select Status</option>

                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceTable;