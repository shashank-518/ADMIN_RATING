import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchRatings = createAsyncThunk("ratings/fetch", async () => {
  const res = await api.get("/ratings/my");
  return res.data.ratings;
});

const ratingSlice = createSlice({
  name: "ratings",
  initialState: { list: [], loading: false },

  extraReducers: (builder) => {
    builder.addCase(fetchRatings.fulfilled, (state, action) => {
      state.list = action.payload;
    });
  },
});

export default ratingSlice.reducer;
