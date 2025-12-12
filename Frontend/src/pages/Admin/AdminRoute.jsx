import { Routes, Route, Navigate } from "react-router-dom";

import SidebarAdmin from "../../Components/SidebarAdmin";

import AdminDashboard from "./Dashboard";
import AdminUsers from "./Users";
import AdminStores from "./Stores";
import CreateUser from "./CreateUsers";
import CreateStore from "./CreateStore";
import UserList from "./UsersList";

export default function AdminRoutes() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">
      
      
      <SidebarAdmin />

      
       <main className="ml-64 h-screen overflow-auto">
      <div className="p-6">
        <Routes>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="users/create" element={<CreateUser />} />
          <Route path="users/:id" element={<UserList />} />
          <Route path="stores" element={<AdminStores />} />
          <Route path="stores/create" element={<CreateStore />} />
          <Route path="*" element={<Navigate to="dashboard" />} />
        </Routes>

      </div>
      </main>
    </div>
  );
}
