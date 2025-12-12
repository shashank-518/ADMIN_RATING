import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/Slice/authSlice";
import { useState } from "react";
import { LayoutDashboard, Star, User, LogOut, Menu } from "lucide-react";

export default function SidebarOwner() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const navItems = [
    { label: "Dashboard", path: "/owner/dashboard", icon: <LayoutDashboard size={18} /> },
    { label: "Store Ratings", path: "/owner/ratings", icon: <Star size={18} /> },
    { label: "Profile", path: "/owner/profile", icon: <User size={18} /> },
  ];

  return (
    <>
      
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-gray-900 dark:bg-gray-800 text-white rounded-xl shadow-md"
      >
        <Menu size={22} />
      </button>

     
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm lg:hidden z-40"
        ></div>
      )}

      
      <div
        className={`
          h-screen
          lg:static top-0 left-0 w-64
          bg-gray-900 dark:bg-[#0f0f0f] text-white
          p-5 flex flex-col shadow-xl border-r border-gray-800
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          z-50
        `}
      >
        
        <button
          onClick={() => setOpen(false)}
          className="lg:hidden mb-4 ml-auto text-gray-300 hover:text-white"
        >
          ✖
        </button>

        <h1 className="text-2xl font-bold mb-8 text-center">Store Owner</h1>

        
        <div className="flex flex-col gap-3">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={`
                flex items-center gap-3 p-3 rounded-lg transition-all duration-300
                ${
                  location.pathname === item.path
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-300 hover:bg-gray-800 dark:hover:bg-[#1d1d1d] hover:text-white"
                }
              `}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </div>

        
        <div className="mt-auto flex flex-col gap-4">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 p-3 rounded-lg bg-red-600 hover:bg-red-700 transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </>
  );
}
