import { createSlice } from "@reduxjs/toolkit";

const tokenFromStorage = localStorage.getItem("token");
const roleFromStorage = localStorage.getItem("role");

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: tokenFromStorage || null,
    role: roleFromStorage || null,
    isAuthenticated: tokenFromStorage ? true : false,
  },
  reducers: {
    setToken: (state, action) => {
      const { token, role } = action.payload;
      state.token = token;
      state.role = role;
      state.isAuthenticated = true;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
    },
    logout: (state) => {
      state.token = null;
      state.role = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
      localStorage.removeItem("role");
    },
  },
});

export const { logout, setToken } = authSlice.actions;
export default authSlice.reducer;
