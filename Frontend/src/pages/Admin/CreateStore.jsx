import { useState } from "react";
import api from "../../api/axios";
import SidebarAdmin from "../../Components/SidebarAdmin";

export default function CreateStore() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    owner_id: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/admin/stores/create", form);
      alert("Store created successfully");
    } catch {
      alert("Failed to create store");
    }
  };

  return (
    <div className="flex min-h-screen justify-center items-center bg-gray-50 p-4 sm:p-8">
  
  
  <div className="w-full max-w-xl bg-white p-8 sm:p-10 rounded-xl shadow-2xl border border-gray-200">
    
    <h1 className="text-4xl font-extrabold mb-8 text-center text-gray-900">
      Create Store
    </h1>

    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      
      
      <input
        className="p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
        placeholder="Store Name"
        type="text"
        required
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      
      <input
        className="p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
        placeholder="Store Email"
        type="email"
        required
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      
      <input
        className="p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
        placeholder="Store Address"
        type="text"
        required
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />

      
      <input
        className="p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
        placeholder="Owner ID"
        type="text"
        required
        onChange={(e) => setForm({ ...form, owner_id: e.target.value })}
      />

      
      <button 
        type="submit"
        className="p-3 mt-2 text-lg font-semibold bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition duration-150 focus:outline-none focus:ring-4 focus:ring-blue-300"
      >
        Create Store
      </button>
      
    </form>
    
  </div>
</div>
  );
}
