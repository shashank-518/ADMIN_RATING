import { createSlice } from "@reduxjs/toolkit";

const TWO_HOURS = 2 * 60 * 60 * 1000;

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  role: localStorage.getItem("role") || null,
  loginTime: localStorage.getItem("loginTime") || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.role = action.payload.user.role;
      state.loginTime = Date.now();

      localStorage.setItem("user", JSON.stringify(state.user));
      localStorage.setItem("token", state.token);
      localStorage.setItem("role", state.role);
      localStorage.setItem("loginTime", state.loginTime);
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.role = null;
      state.loginTime = null;

      localStorage.clear();
    },

    checkExpiry: (state) => {
      if (!state.loginTime) return;

      const now = Date.now();
      if (now - state.loginTime > TWO_HOURS) {
        state.user = null;
        state.token = null;
        state.role = null;
        state.loginTime = null;
        localStorage.clear();
      }
    },
  },
});

export const { loginSuccess, logout, checkExpiry } = authSlice.actions;
export default authSlice.reducer;
