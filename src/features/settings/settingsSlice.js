
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  attendanceThreshold: 45,
  institutionName: "CampusTrack University",
  academicYear: "2026-2027",
  theme: "light",
  notifications: true,
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,

  reducers: {
    setAttendanceThreshold: (state, action) => {
      state.attendanceThreshold = Number(action.payload);
    },

    setInstitutionName: (state, action) => {
      state.institutionName = action.payload;
    },

    setAcademicYear: (state, action) => {
      state.academicYear = action.payload;
    },

    toggleTheme: (state) => {
      state.theme = state.theme === "dark" ? "light" : "dark";
    },

    setTheme: (state, action) => {
      state.theme = action.payload === "dark" ? "dark" : "light";
    },

    toggleNotifications: (state) => {
      state.notifications = !state.notifications;
    },
  },
});

export const {
  setAttendanceThreshold,
  setInstitutionName,
  setAcademicYear,
  toggleTheme,
  setTheme,
  toggleNotifications,
} = settingsSlice.actions;

export default settingsSlice.reducer;
