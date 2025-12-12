import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function SideBar() {
  const { user } = useSelector((state) => state.auth);

  const adminLinks = [
    { path: "/admin/dashboard", label: "Dashboard" },
    { path: "/admin/users", label: "Users" },
    { path: "/admin/stores", label: "Stores" },
  ];

  const ownerLinks = [
    { path: "/owner/dashboard", label: "Dashboard" },
  ];

  const userLinks = [
    { path: "/user/stores", label: "Browse Stores" },
    { path: "/user/ratings", label: "My Ratings" },
  ];

  let menu = [];
  if (user?.role === "ADMIN") menu = adminLinks;
  if (user?.role === "OWNER") menu = ownerLinks;
  if (user?.role === "USER") menu = userLinks;

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 h-screen p-5 shadow-lg">
      <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-6">
        Menu
      </h2>

      <ul className="space-y-2">
        {menu.map((item, i) => (
          <li key={i}>
            <Link
              to={item.path}
              className="
                block px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 
                hover:bg-blue-600 hover:text-white dark:hover:bg-blue-700 
                transition-all font-medium
              "
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
