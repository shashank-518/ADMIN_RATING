import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { checkExpiry } from "./redux/Slice/authSlice";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import ProtectedRoute from "./Components/ProtectedRoute";
import AuthRedirect from "./Components/AuthRedirect";



import OwnerDashboard from "./pages/Owner/OwnerDashboard.jsx";
import OwnerStoreRatings from "./pages/Owner/OwnerStoreRatings.jsx";
import OwnerProfile from "./pages/Owner/OwnerProfile.jsx";
import RoleRedirect from "./Components/RoleRedirect.jsx";



import AdminRoutes from "./pages/Admin/AdminRoute.jsx";


import StoreList from "./pages/Users/StoreList.jsx";
import SubmitRating from "./pages/Users/SubmitRating.jsx";
import UpdateRating from "./pages/Users/UpdateRating.jsx";


function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkExpiry());
    const interval = setInterval(() => {
      dispatch(checkExpiry());
    }, 60000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        
        
        <Route
          path="/login"
          element={
            <AuthRedirect>
              <Login />
            </AuthRedirect>
          }
        />

        <Route
          path="/signup"
          element={
            <AuthRedirect>
              <Signup />
            </AuthRedirect>
          }
        />

        
        <Route
          path="/owner/dashboard"
          element={
            <ProtectedRoute allowedRoles={["OWNER"]}>
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/owner/ratings"
          element={
            <ProtectedRoute allowedRoles={["OWNER"]}>
              <OwnerStoreRatings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/profile"
          element={
            <ProtectedRoute allowedRoles={["OWNER"]}>
              <OwnerProfile/>
            </ProtectedRoute>
          }
        />

        

        


        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminRoutes />
            </ProtectedRoute>
          }
        />


          <Route
          path="/user/stores"
          element={
            <ProtectedRoute allowedRoles={["USER"]}>
              <StoreList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/rate/:id"
          element={
            <ProtectedRoute allowedRoles={["USER"]}>
              <SubmitRating />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/rate/edit/:id"
          element={
            <ProtectedRoute allowedRoles={["USER"]}>
              <UpdateRating />
            </ProtectedRoute>
          }
        />
      
        

        
        <Route path="/" element={<RoleRedirect/>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
