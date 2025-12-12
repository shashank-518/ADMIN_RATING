import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchStores = createAsyncThunk("stores/fetch", async () => {
  const res = await api.get("/admin/stores");
  return res.data.stores;
});

const storeSlice = createSlice({
  name: "stores",
  initialState: { list: [], loading: false },

  extraReducers: (builder) => {
    builder
      .addCase(fetchStores.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchStores.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      });
  },
});

export default storeSlice.reducer;
