import { useState } from "react";
import api from "../../api/axios";
import SidebarAdmin from "../../Components/SidebarAdmin";

export default function CreateUser() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    role: "USER",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/admin/users/create", form);
      alert("User created successfully");
    } catch {
      alert("Failed to create user");
    }
  };

  return (
    <div className="flex min-h-screen justify-center items-center bg-gray-100">
      

      <div className="p-8 max-w-xl w-full bg-white rounded-xl shadow-2xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Create User</h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>

          <input
            className="p-3 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="p-3 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            className="p-3 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
            placeholder="Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />

          <input
            className="p-3 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <select
            className="p-3 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500 bg-white"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="USER">USER</option>
            <option value="OWNER">OWNER</option>
            <option value="ADMIN">ADMIN</option>
          </select>

          <button className="p-3 bg-blue-600 text-white rounded-lg">Create</button>
        </form>
      </div>
    </div>
  );
}
