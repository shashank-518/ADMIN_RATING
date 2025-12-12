import axios from "axios";
import store from "../redux/Store.js";
import { logout } from "../redux/Slice/authSlice";


const api = axios.create({
  baseURL: "http://localhost:4000", 
  withCredentials: false,
});


api.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const token = state.auth.token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);


api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      store.dispatch(logout());
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
