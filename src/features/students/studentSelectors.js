import { createSelector } from "@reduxjs/toolkit";

export const selectAllStudents = (state) =>
  state.students.students;

export const selectStudentLoading = (state) =>
  state.students.loading;

export const selectStudentError = (state) =>
  state.students.error;

export const selectStudentFilters = (state) =>
  state.filters;

export const selectFilteredStudents = createSelector(
  [selectAllStudents, selectStudentFilters],
  (students, filters) => {
    const search = (filters.search || "").toLowerCase();

    return students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(search) ||
        student.studentId.toLowerCase().includes(search);

      const matchesDepartment =
        !filters.department ||
        filters.department === "All" ||
        student.department === filters.department;

      const matchesSemester =
        !filters.semester ||
        filters.semester === "All" ||
        student.semester === filters.semester;

      const matchesSection =
        !filters.section ||
        filters.section === "All" ||
        student.section === filters.section;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesSemester &&
        matchesSection
      );
    });
  }
);

export const selectTotalStudents = createSelector(
  [selectAllStudents],
  (students) => students.length
);