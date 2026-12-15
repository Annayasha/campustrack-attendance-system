import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Save, ClipboardCheck } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../app/hooks";

import {
  fetchStudents,
} from "../features/students/studentsSlice";

import {
  fetchAttendance,
  saveAttendance,
} from "../features/attendance/attendanceSlice";

import {
  setDate,
  setSubject,
  setSemester,
  setSection,
} from "../features/filters/filtersSlice";

import AttendanceTable from "../components/AttendanceTable";

function Attendance() {
  const dispatch = useAppDispatch();

  const students = useAppSelector((state) => state.students.students);
  const records = useAppSelector((state) => state.attendance.records);
  const filters = useAppSelector((state) => state.filters);
  const loading = useAppSelector((state) => state.attendance.loading);

  const [statuses, setStatuses] = useState({});

  const subjects = [
    "Data Structures",
    "Database Management",
    "Operating Systems",
    "Computer Networks",
    "Web Development",
    "Software Engineering",
  ];

  useEffect(() => {
    if (students.length === 0) dispatch(fetchStudents());
    if (records.length === 0) dispatch(fetchAttendance());
  }, [dispatch, students.length, records.length]);

  const classStudents = useMemo(() => {
    return students.filter((student) => {
      return (
        (filters.semester === "All" ||
          student.semester === filters.semester) &&
        (filters.section === "All" ||
          student.section === filters.section)
      );
    });
  }, [students, filters.semester, filters.section]);

  useEffect(() => {
    const initialStatuses = {};

    classStudents.forEach((student) => {
      const existing = records.find(
        (record) =>
          record.studentId === student.id &&
          record.subject === filters.subject &&
          record.date === filters.date
      );

      initialStatuses[student.id] = existing?.status || "";
    });

    setStatuses(initialStatuses);
  }, [classStudents, records, filters.subject, filters.date]);

  const handleStatusChange = (studentId, status) => {
    setStatuses((previous) => ({
      ...previous,
      [studentId]: status,
    }));
  };

  const handleSave = async () => {
    if (filters.subject === "All") {
      alert("Please select a subject first.");
      return;
    }

    const markedStudents = classStudents.filter(
      (student) => statuses[student.id]
    );

    if (markedStudents.length === 0) {
      alert("Please mark attendance for at least one student.");
      return;
    }

    for (const student of markedStudents) {
      await dispatch(
        saveAttendance({
          studentId: student.id,
          studentName: student.name,
          subject: filters.subject,
          semester: student.semester,
          section: student.section,
          date: filters.date,
          status: statuses[student.id],
        })
      );
    }

    alert("Attendance saved successfully!");
  };

  const attendanceList = classStudents.map((student) => ({
    ...student,
    attendanceStatus: statuses[student.id] || "",
  }));

  const markedCount = Object.values(statuses).filter(Boolean).length;

  return (
    <div className="page-content">
      <div className="page-intro">
        <div>
          <h2>Mark Attendance</h2>
          <p>Record daily student attendance by class and subject.</p>
        </div>
      </div>

      <section className="panel attendance-controls">
        <div className="panel-heading">
          <div>
            <h3>Class Configuration</h3>
            <p>Select the class and subject before marking attendance.</p>
          </div>

          <div className="control-icon">
            <ClipboardCheck size={22} />
          </div>
        </div>

        <div className="filter-grid">
          <label>
            <span><CalendarDays size={15} /> Attendance Date</span>

            <input
              type="date"
              value={filters.date}
              onChange={(event) =>
                dispatch(setDate(event.target.value))
              }
            />
          </label>

          <label>
            <span>Subject</span>

            <select
              value={filters.subject}
              onChange={(event) =>
                dispatch(setSubject(event.target.value))
              }
            >
              <option value="All">Select Subject</option>

              {subjects.map((subject) => (
                <option key={subject}>{subject}</option>
              ))}
            </select>
          </label>

          <label>
            <span>Semester</span>

            <select
              value={filters.semester}
              onChange={(event) =>
                dispatch(setSemester(event.target.value))
              }
            >
              <option value="All">All Semesters</option>

              {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
                <option key={semester} value={String(semester)}>
                  Semester {semester}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>Section</span>

            <select
              value={filters.section}
              onChange={(event) =>
                dispatch(setSection(event.target.value))
              }
            >
              <option value="All">All Sections</option>
              <option>A</option>
              <option>B</option>
              <option>C</option>
            </select>
          </label>
        </div>
      </section>

      <section className="panel">
        <div className="attendance-table-heading">
          <div>
            <h3>Student Attendance Register</h3>
            <p>{classStudents.length} registered students</p>
          </div>

          <span className="marked-count">
            {markedCount}/{classStudents.length} marked
          </span>
        </div>

        {loading ? (
          <div className="loading-state">Loading attendance...</div>
        ) : (
          <AttendanceTable
            records={attendanceList}
            onStatusChange={handleStatusChange}
          />
        )}

        <div className="attendance-footer">
          <p>Remember to save your changes.</p>

          <button className="btn-primary" onClick={handleSave}>
            <Save size={18} /> Save Attendance
          </button>
        </div>
      </section>
    </div>
  );
}

export default Attendance;