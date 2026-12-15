
import { configureStore } from "@reduxjs/toolkit";

import studentsReducer from "../features/students/studentsSlice";
import attendanceReducer from "../features/attendance/attendanceSlice";
import filtersReducer from "../features/filters/filtersSlice";
import settingsReducer from "../features/settings/settingsSlice";

import loggerMiddleware from "../middleware/loggerMiddleware";
import { loadState, saveState } from "../utils/storage";

const persistedState = loadState();

export const store = configureStore({
  reducer: {
    students: studentsReducer,
    attendance: attendanceReducer,
    filters: filtersReducer,
    settings: settingsReducer,
  },

  preloadedState: persistedState,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),

  devTools: import.meta.env.DEV,
});

// Persist application data whenever Redux state changes
store.subscribe(() => {
  const state = store.getState();

  saveState({
    students: state.students,
    attendance: state.attendance,
    settings: state.settings,
  });
});

export default store;
