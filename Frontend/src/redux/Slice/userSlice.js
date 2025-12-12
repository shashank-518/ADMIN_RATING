import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const res = await api.get("/admin/users");
  return res.data.users;
});

const userSlice = createSlice({
  name: "users",
  initialState: { list: [], loading: false },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      });
  },
});

export default userSlice.reducer;
