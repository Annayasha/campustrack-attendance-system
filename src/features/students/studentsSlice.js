import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchStudentsAPI,
  addStudentAPI,
  updateStudentAPI,
  deleteStudentAPI,
} from "../../services/api";

export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchStudentsAPI();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createStudent = createAsyncThunk(
  "students/createStudent",
  async (student, { rejectWithValue }) => {
    try {
      return await addStudentAPI(student);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const editStudent = createAsyncThunk(
  "students/editStudent",
  async (student, { rejectWithValue }) => {
    try {
      return await updateStudentAPI(student);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const removeStudent = createAsyncThunk(
  "students/removeStudent",
  async (id, { rejectWithValue }) => {
    try {
      await deleteStudentAPI(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  students: [],
  loading: false,
  error: null,
  success: false,
};

const studentsSlice = createSlice({
  name: "students",
  initialState,

  reducers: {
    clearStudentMessages: (state) => {
      state.error = null;
      state.success = false;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.students = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createStudent.fulfilled, (state, action) => {
        state.students.push(action.payload);
        state.success = true;
        state.error = null;
      })
      .addCase(createStudent.rejected, (state, action) => {
        state.error = action.payload;
        state.success = false;
      })

      .addCase(editStudent.fulfilled, (state, action) => {
        const index = state.students.findIndex(
          (student) => student.id === action.payload.id
        );

        if (index !== -1) {
          state.students[index] = action.payload;
        }

        state.success = true;
      })
      .addCase(editStudent.rejected, (state, action) => {
        state.error = action.payload;
        state.success = false;
      })

      .addCase(removeStudent.fulfilled, (state, action) => {
        state.students = state.students.filter(
          (student) => student.id !== action.payload
        );

        state.success = true;
      })
      .addCase(removeStudent.rejected, (state, action) => {
        state.error = action.payload;
        state.success = false;
      });
  },
});

export const { clearStudentMessages } = studentsSlice.actions;

export default studentsSlice.reducer;