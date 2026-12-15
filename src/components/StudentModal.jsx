import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyStudent = {
  studentId: "",
  name: "",
  department: "Computer Science",
  semester: "6",
  section: "A",
  email: "",
};

function StudentModal({ isOpen, onClose, onSave, student }) {
  const [formData, setFormData] = useState(emptyStudent);

  useEffect(() => {
    if (student) {
      setFormData(student);
    } else {
      setFormData(emptyStudent);
    }
  }, [student, isOpen]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave({
      ...formData,
      id: student?.id || `STU-${Date.now()}`,
    });
  };

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div
        className="student-modal"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>{student ? "Edit Student" : "Add New Student"}</h2>
            <p>Enter the student's academic information.</p>
          </div>

          <button className="icon-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Student ID
              <input
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                placeholder="e.g. BCA2024012"
                required
              />
            </label>

            <label>
              Full Name
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Student name"
                required
              />
            </label>

            <label>
              Department
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
              >
                <option>Computer Science</option>
                <option>Business Administration</option>
                <option>Information Technology</option>
                <option>Commerce</option>
              </select>
            </label>

            <label>
              Semester
              <select
                name="semester"
                value={formData.semester}
                onChange={handleChange}
              >
                {["1", "2", "3", "4", "5", "6", "7", "8"].map((semester) => (
                  <option key={semester} value={semester}>
                    Semester {semester}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Section
              <select
                name="section"
                value={formData.section}
                onChange={handleChange}
              >
                <option>A</option>
                <option>B</option>
                <option>C</option>
              </select>
            </label>

            <label>
              Email Address
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="student@example.com"
                required
              />
            </label>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="btn-primary">
              {student ? "Save Changes" : "Add Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentModal;