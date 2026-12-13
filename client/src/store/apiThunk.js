import { createAsyncThunk } from '@reduxjs/toolkit';

export function apiThunk(type, request) {
  return createAsyncThunk(type, async (arg, { rejectWithValue }) => {
    try {
      return await request(arg);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  });
}
