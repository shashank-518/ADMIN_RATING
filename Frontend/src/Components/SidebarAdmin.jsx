// src/Components/SidebarAdmin.jsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/Slice/authSlice";
import { useState, useEffect } from "react";
import { Menu, LogOut, LayoutDashboard, Store, Users, PlusCircle } from "lucide-react";

export default function SidebarAdmin() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => (document.body.style.overflow = "");
  }, [open]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const menu = [
    { name: "Dashboard", icon: <LayoutDashboard size={18} />, path: "/admin/dashboard" },
    { name: "Users", icon: <Users size={18} />, path: "/admin/users" },
    { name: "Create User", icon: <PlusCircle size={18} />, path: "/admin/users/create" },
    { name: "Stores", icon: <Store size={18} />, path: "/admin/stores" },
    { name: "Create Store", icon: <PlusCircle size={18} />, path: "/admin/stores/create" }
  ];

  return (
    <>
      
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-60 p-2 bg-gray-900 text-white rounded-md shadow"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-55 lg:hidden"
        />
      )}

      
      <aside
        className={`
          fixed top-0 left-0 z-70 h-screen w-64
          bg-gray-900 text-white p-5 border-r border-gray-800 shadow-xl
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Admin Panel</h2>
          <button className="lg:hidden text-gray-300" onClick={() => setOpen(false)}>✕</button>
        </div>

        <nav className="flex flex-col gap-2">
          {menu.map((m) => (
            <Link
              key={m.path}
              to={m.path}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 p-3 rounded-md transition
                ${location.pathname === m.path ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-800"}`}
            >
              {m.icon}
              <span>{m.name}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-md bg-red-600 hover:bg-red-700 transition"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
