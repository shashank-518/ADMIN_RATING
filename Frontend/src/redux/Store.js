import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Slice/authSlice";
import userReducer from "./Slice/userSlice";
import storeReducer from "./Slice/storeSlice";
import ratingReducer from "./Slice/ratingSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer,
    stores: storeReducer,
    ratings: ratingReducer,
  },
});

export default store;
