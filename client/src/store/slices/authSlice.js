import { createSlice, isFulfilled, isPending, isRejected } from '@reduxjs/toolkit';
import { api } from '../../services/api.js';
import { apiThunk } from '../apiThunk.js';

export const loginUser = apiThunk('auth/login', (credentials) =>
  api.post('/auth/login', credentials)
);
export const registerUser = apiThunk('auth/register', (data) => api.post('/auth/register', data));
export const fetchCurrentUser = apiThunk('auth/me', () => api.get('/auth/me'));

const authThunks = [loginUser, registerUser, fetchCurrentUser];

const saveSession = (state, { token, user }) => {
  localStorage.setItem('token', token);
  state.token = token;
  state.user = user;
};

const clearSession = (state) => {
  localStorage.removeItem('token');
  state.token = null;
  state.user = null;
};

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('token'),
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      clearSession(state);
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.fulfilled, (state, { payload }) => saveSession(state, payload))
      .addCase(registerUser.fulfilled, (state, { payload }) => saveSession(state, payload))
      .addCase(fetchCurrentUser.fulfilled, (state, { payload }) => {
        state.user = payload.user;
      })
      .addCase(fetchCurrentUser.rejected, (state) => clearSession(state))
      .addMatcher(isPending(...authThunks), (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(isFulfilled(...authThunks), (state) => {
        state.loading = false;
      })
      .addMatcher(isRejected(...authThunks), (state, { payload, error }) => {
        state.loading = false;
        state.error = payload ?? error.message;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
