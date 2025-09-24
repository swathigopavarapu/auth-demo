import { createSlice } from '@reduxjs/toolkit';

const safeParseAuth = () => {
  try {
    return JSON.parse(localStorage.getItem('auth')) || {};
  } catch (e) {
    return {};
  }
};

const persisted = safeParseAuth();

const initialState = {
  user: persisted.user || null,
  token: persisted.token || null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signupSuccess(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    logout(state) {
      state.user = null;
      state.token = null;
    },
  },
});

export const { signupSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
