import { useEffect, useState } from "react";
import { Plus, Search, Pencil, Trash2, Users } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../app/hooks";

import {
  createStudent,
  editStudent,
  fetchStudents,
  removeStudent,
} from "../features/students/studentsSlice";

import {
  selectFilteredStudents,
  selectStudentLoading,
} from "../features/students/studentSelectors";

import {
  setSearch,
  setDepartment,
  setSemester,
  setSection,
} from "../features/filters/filtersSlice";

import StudentModal from "../components/StudentModal";
import StatCard from "../components/StatCard";

function Students() {
  const dispatch = useAppDispatch();

  const students = useAppSelector(selectFilteredStudents);
  const allStudents = useAppSelector((state) => state.students.students);
  const loading = useAppSelector(selectStudentLoading);
  const filters = useAppSelector((state) => state.filters);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    if (allStudents.length === 0) {
      dispatch(fetchStudents());
    }
  }, [dispatch, allStudents.length]);

  const handleSave = async (student) => {
    const isEditing = Boolean(editingStudent);

    const result = isEditing
      ? await dispatch(editStudent(student))
      : await dispatch(createStudent(student));

    if (!result.error) {
      setModalOpen(false);
      setEditingStudent(null);
    }
  };

  const handleDelete = (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${name}?`
    );

    if (confirmed) {
      dispatch(removeStudent(id));
    }
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setModalOpen(true);
  };

  const openAddModal = () => {
    setEditingStudent(null);
    setModalOpen(true);
  };

  return (
    <div className="page-content">
      <div className="page-intro">
        <div>
          <h2>Student Directory</h2>
          <p>Manage student profiles and academic information.</p>
        </div>

        <button className="btn-primary" onClick={openAddModal}>
          <Plus size={18} /> Add Student
        </button>
      </div>

      <div className="stats-grid single-stat">
        <StatCard
          title="Total Registered Students"
          value={allStudents.length}
          subtitle="Across all departments"
          icon={Users}
          color="green"
        />
      </div>

      <section className="panel">
        <div className="filter-toolbar">
          <div className="search-box">
            <Search size={18} />

            <input
              placeholder="Search by name or student ID..."
              value={filters.search}
              onChange={(event) =>
                dispatch(setSearch(event.target.value))
              }
            />
          </div>

          <select
            value={filters.department}
            onChange={(event) =>
              dispatch(setDepartment(event.target.value))
            }
          >
            <option value="All">All Departments</option>
            <option>Computer Science</option>
            <option>Business Administration</option>
            <option>Information Technology</option>
            <option>Commerce</option>
          </select>

          <select
            value={filters.semester}
            onChange={(event) =>
              dispatch(setSemester(event.target.value))
            }
          >
            <option value="All">All Semesters</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <option key={item} value={String(item)}>
                Semester {item}
              </option>
            ))}
          </select>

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
        </div>

        <div className="table-heading">
          <div>
            <h3>All Students</h3>
            <span>{students.length} students found</span>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">Loading students...</div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Section</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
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
                    <td>Semester {student.semester}</td>
                    <td>{student.section}</td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="action-edit"
                          onClick={() => openEditModal(student)}
                          title="Edit student"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="action-delete"
                          onClick={() =>
                            handleDelete(student.id, student.name)
                          }
                          title="Delete student"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {students.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-table">
                      No matching students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <StudentModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingStudent(null);
        }}
        onSave={handleSave}
        student={editingStudent}
      />
    </div>
  );
}

export default Students;