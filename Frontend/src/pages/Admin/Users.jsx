import { useEffect, useState, useCallback } from "react";
import api from "../../api/axios";
import SidebarAdmin from "../../Components/SidebarAdmin";
import { Link } from "react-router-dom";
import { Search, RotateCcw, UserPlus } from "lucide-react";

export default function Users() {
  const initialFilters = { name: "", email: "", address: "", role: "" };
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(false);

  
  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/users", { params: filters });
      setUsers(res.data.users);
    } catch {
      alert("Failed to load users");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const FilterInput = ({ name, placeholder, value, onChange }) => (
    <input
      type="text"
      name={name}
      placeholder={placeholder}
      value={value}
      className="p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 w-full"
      onChange={onChange}
    />
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SidebarAdmin />

      <div className="flex-1 p-4 md:p-8 lg:p-12">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900">User Management</h1>
          <Link
            to="/admin/users/create"
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition duration-150"
          >
            <UserPlus size={20} />
            Add New User
          </Link>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Filter Users</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <FilterInput
              name="name"
              placeholder="Name"
              value={filters.name}
              onChange={(e) => setFilters({ ...filters, name: e.target.value })}
            />

            <FilterInput
              name="email"
              placeholder="Email"
              value={filters.email}
              onChange={(e) => setFilters({ ...filters, email: e.target.value })}
            />

            <FilterInput
              name="address"
              placeholder="Address"
              value={filters.address}
              onChange={(e) => setFilters({ ...filters, address: e.target.value })}
            />

           
            <div className="flex flex-col justify-center">
              <span className="text-sm font-medium text-gray-500 mb-1">Role:</span>
              <div className="flex items-center space-x-4">
                {["", "OWNER", "USER", "ADMIN"].map((role) => (
                  <label key={role || "all"} className="flex items-center space-x-1 cursor-pointer">
                    <input
                      type="radio"
                      name="roleFilter"
                      value={role}
                      checked={filters.role === role}
                      onChange={(e) => setFilters({ ...filters, role: e.target.value })}
                      className="form-radio h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{role || "All"}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="col-span-1 sm:col-span-2 lg:col-span-4 flex justify-end gap-4 mt-4">
              <button
                onClick={handleResetFilters}
                className="flex items-center gap-2 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition duration-150"
              >
                <RotateCcw size={18} />
                Reset
              </button>

              <button
                onClick={loadUsers}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition duration-150 disabled:bg-blue-400"
              >
                {loading ? "Loading..." : (
                  <>
                    <Search size={18} />
                    Search
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-max bg-white rounded-xl shadow-lg border-collapse">
            <thead className="bg-gray-100 sticky top-0">
              <tr className="text-sm font-semibold text-gray-600 uppercase border-b border-gray-200">
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-left">Role</th>
                <th className="p-4 text-left">Address</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((u, index) => (
                  <tr
                    key={u.id}
                    className={`
                      text-gray-700 transition duration-150 hover:bg-blue-50 
                      ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                    `}
                  >
                    <td className="p-4 font-medium">{u.name}</td>
                    <td className="p-4 text-sm">{u.email}</td>
                    <td className="p-4">
                      <span className={`
                        inline-block px-3 py-1 text-xs font-semibold rounded-full 
                        ${u.role === 'ADMIN' ? 'bg-red-100 text-red-800' :
                        u.role === 'OWNER' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'}
                      `}>
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-500">{u.address || 'N/A'}</td>
                    <td className="p-4 text-center">
                      <Link
                        to={`/admin/users/${u.id}`}
                        className="text-blue-600 hover:text-blue-800 font-medium transition duration-150"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-gray-500">
                    {loading ? "Fetching data..." : "No users found matching the current filters."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
