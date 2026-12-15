import { createSelector } from "@reduxjs/toolkit";

export const selectAttendanceRecords = (state) =>
  state.attendance.records;

export const selectAttendanceFilters = (state) =>
  state.filters;

export const selectAttendanceSummary = createSelector(
  [selectAttendanceRecords],
  (records) => {
    const total = records.length;

    const present = records.filter(
      (record) => record.status === "Present"
    ).length;

    const absent = records.filter(
      (record) => record.status === "Absent"
    ).length;

    const internship = records.filter(
      (record) => record.status === "Internship Placed"
    ).length;

    const engagement = records.filter(
      (record) => record.status === "Official Engagement"
    ).length;

    return {
      total,
      present,
      absent,
      internship,
      engagement,
      late: 0,
      percentage: total
        ? Math.round((present / total) * 100)
        : 0,
    };
  }
);

export const selectAttendanceByStudent = createSelector(
  [selectAttendanceRecords],
  (records) => {
    const summary = {};

    records.forEach((record) => {
      if (!summary[record.studentId]) {
        summary[record.studentId] = {
          total: 0,
          present: 0,
          absent: 0,
          internship: 0,
          engagement: 0,
        };
      }

      const item = summary[record.studentId];

      item.total += 1;

      if (record.status === "Present") item.present += 1;
      if (record.status === "Absent") item.absent += 1;
      if (record.status === "Internship Placed") item.internship += 1;
      if (record.status === "Official Engagement") item.engagement += 1;
    });

    return summary;
  }
);

export const selectFilteredAttendance = createSelector(
  [selectAttendanceRecords, selectAttendanceFilters],
  (records, filters) => {
    return records.filter((record) => {
      const matchesDate =
        !filters.date || record.date === filters.date;

      const matchesSubject =
        !filters.subject ||
        filters.subject === "All" ||
        record.subject === filters.subject;

      const matchesSemester =
        !filters.semester ||
        filters.semester === "All" ||
        record.semester === filters.semester;

      return matchesDate && matchesSubject && matchesSemester;
    });
  }
);
