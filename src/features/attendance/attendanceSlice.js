import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  fetchAttendanceAPI,
  saveAttendanceAPI,
  updateAttendanceAPI,
} from "../../services/api";

export const fetchAttendance = createAsyncThunk(
  "attendance/fetchAttendance",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchAttendanceAPI();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const saveAttendance = createAsyncThunk(
  "attendance/saveAttendance",
  async (record, { rejectWithValue, getState }) => {
    try {
      const records = getState().attendance.records;

      const existing = records.find(
        (item) =>
          item.studentId === record.studentId &&
          item.subject === record.subject &&
          item.date === record.date
      );

      if (existing) {
        return await updateAttendanceAPI({
          ...existing,
          ...record,
          id: existing.id,
        });
      }

      return await saveAttendanceAPI({
        ...record,
        id: record.id || `ATT-${Date.now()}-${record.studentId}`,
      });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  records: [],
  loading: false,
  error: null,
  success: false,
};

const attendanceSlice = createSlice({
  name: "attendance",
  initialState,

  reducers: {
    clearAttendanceMessages: (state) => {
      state.error = null;
      state.success = false;
    },

    resetAttendance: (state) => {
      state.records = [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchAttendance.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAttendance.fulfilled, (state, action) => {
        state.loading = false;
        state.records = action.payload;
      })
      .addCase(fetchAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(saveAttendance.pending, (state) => {
        state.success = false;
        state.error = null;
      })
      .addCase(saveAttendance.fulfilled, (state, action) => {
        const index = state.records.findIndex(
          (item) => item.id === action.payload.id
        );

        if (index !== -1) {
          state.records[index] = action.payload;
        } else {
          state.records.push(action.payload);
        }

        state.success = true;
      })
      .addCase(saveAttendance.rejected, (state, action) => {
        state.error = action.payload;
        state.success = false;
      });
  },
});

export const {
  clearAttendanceMessages,
  resetAttendance,
} = attendanceSlice.actions;

export default attendanceSlice.reducer;