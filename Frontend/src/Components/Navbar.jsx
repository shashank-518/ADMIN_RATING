import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import ThemeToggle from "./ToggleTheme";

export default function Navbar() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  return (
    <nav className="w-full bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          ⭐ StoreReview
        </Link>

        <div className="flex gap-6 items-center">
          {user ? (
            <>
              <span className="text-gray-600 dark:text-gray-300 text-sm">
                Hello, <b>{user.name}</b>
              </span>

              <button
                onClick={() => dispatch(logout())}
                className="px-4 py-2 rounded-lg text-white bg-red-500 hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition"
            >
              Login
            </Link>

)}
<ThemeToggle/>
        </div>
      </div>
    </nav>
  );
}
