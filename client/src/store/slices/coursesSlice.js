import { createSlice, isFulfilled, isPending, isRejected } from '@reduxjs/toolkit';
import { api } from '../../services/api.js';
import { apiThunk } from '../apiThunk.js';
import { logout } from './authSlice.js';

export const fetchCourses = apiThunk('courses/fetchAll', () => api.get('/courses'));
export const fetchCourse = apiThunk('courses/fetchOne', (id) => api.get(`/courses/${id}`));
export const createCourse = apiThunk('courses/create', (body) => api.post('/courses', body));
export const deleteCourse = apiThunk('courses/delete', (id) => api.delete(`/courses/${id}`));
export const fetchAssignments = apiThunk('courses/fetchAssignments', (courseId) =>
  api.get(`/courses/${courseId}/assignments`)
);
export const createAssignment = apiThunk('courses/createAssignment', ({ courseId, body }) =>
  api.post(`/courses/${courseId}/assignments`, body)
);
export const deleteAssignment = apiThunk('courses/deleteAssignment', (id) =>
  api.delete(`/assignments/${id}`)
);
export const fetchMyEnrollments = apiThunk('courses/fetchMyEnrollments', () =>
  api.get('/enrollments/mine')
);
export const enrollInCourse = apiThunk('courses/enroll', (courseId) =>
  api.post('/enrollments', { courseId })
);

const coursesThunks = [
  fetchCourses,
  fetchCourse,
  createCourse,
  deleteCourse,
  fetchAssignments,
  createAssignment,
  deleteAssignment,
  fetchMyEnrollments,
  enrollInCourse,
];

const initialState = {
  list: [],
  current: null,
  assignments: [],
  myEnrollments: [],
  loading: false,
  error: null,
};

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.fulfilled, (state, { payload }) => {
        state.list = payload;
      })
      .addCase(fetchCourse.fulfilled, (state, { payload }) => {
        state.current = payload;
      })
      .addCase(createCourse.fulfilled, (state, { payload }) => {
        state.list.unshift(payload);
      })
      .addCase(deleteCourse.fulfilled, (state, { meta }) => {
        state.list = state.list.filter((course) => course._id !== meta.arg);
        if (state.current?._id === meta.arg) {
          state.current = null;
        }
      })
      .addCase(fetchAssignments.fulfilled, (state, { payload }) => {
        state.assignments = payload;
      })
      .addCase(createAssignment.fulfilled, (state, { payload }) => {
        state.assignments.push(payload);
      })
      .addCase(deleteAssignment.fulfilled, (state, { meta }) => {
        state.assignments = state.assignments.filter((a) => a._id !== meta.arg);
      })
      .addCase(fetchMyEnrollments.fulfilled, (state, { payload }) => {
        state.myEnrollments = payload;
      })
      .addCase(enrollInCourse.fulfilled, (state, { payload }) => {
        state.myEnrollments.unshift(payload);
      })
      .addCase(logout, () => initialState)
      .addMatcher(isPending(...coursesThunks), (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(isFulfilled(...coursesThunks), (state) => {
        state.loading = false;
      })
      .addMatcher(isRejected(...coursesThunks), (state, { payload, error }) => {
        state.loading = false;
        state.error = payload ?? error.message;
      });
  },
});

export const { clearError } = coursesSlice.actions;
export default coursesSlice.reducer;
