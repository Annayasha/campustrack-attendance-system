
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3001";
const handleResponse = async (response) => {
  if (!response.ok) {
    throw new Error(
      `API Error: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
};

// Fetch all students
export const fetchStudentsAPI = async () => {
  const response = await fetch(`${API_URL}/students`);
  return handleResponse(response);
};

// Add a new student
export const addStudentAPI = async (student) => {
  const response = await fetch(`${API_URL}/students`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  return handleResponse(response);
};

// Update an existing student
export const updateStudentAPI = async (student) => {
  const response = await fetch(
    `${API_URL}/students/${student.id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(student),
    }
  );

  return handleResponse(response);
};

// Delete a student
export const deleteStudentAPI = async (studentId) => {
  const response = await fetch(
    `${API_URL}/students/${studentId}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error("Unable to delete student.");
  }

  return studentId;
};

// Fetch attendance records
export const fetchAttendanceAPI = async () => {
  const response = await fetch(`${API_URL}/attendance`);
  return handleResponse(response);
};

// Save attendance record
export const saveAttendanceAPI = async (attendance) => {
  const response = await fetch(`${API_URL}/attendance`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(attendance),
  });

  return handleResponse(response);
};

// Update attendance record
export const updateAttendanceAPI = async (attendance) => {
  const response = await fetch(
    `${API_URL}/attendance/${attendance.id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(attendance),
    }
  );

  return handleResponse(response);
};

