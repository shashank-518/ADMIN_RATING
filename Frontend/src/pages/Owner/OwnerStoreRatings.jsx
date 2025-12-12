import { useState, useEffect } from "react";
import api from "../../api/axios";
import SidebarOwner from "../../Components/SidebarOwner";

export default function OwnerStoreRatings() {
  const [ratings, setRatings] = useState([]);

  const fetchRatings = async () => {
    try {
      const res = await api.post("/owner/storeRate");
      setRatings(res.data.ratings || []);
    } catch (err) {
      alert("Failed to load rating list");
    }
  };

  useEffect(() => {
    fetchRatings();
  }, []);
  
  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-950 pt-20 lg:pt-0">
  <SidebarOwner />

  <div className="flex-1 p-8">
    <h1 className="text-3xl font-semibold mb-6 dark:text-gray-100">
      Users Who Rated Your Store
    </h1>

        <div className="overflow-x-auto rounded-xl shadow">
          <table className="w-full bg-white dark:bg-gray-900">
            <thead>
              <tr className="border-b dark:border-gray-700">
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-left">Rating</th>
                <th className="p-3 text-left">Comment</th>
              </tr>
            </thead>

            <tbody>
              {ratings.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center py-4 text-gray-500">
                    No ratings yet.
                  </td>
                </tr>
              ) : (
                ratings.map((r, index) => (
                  <tr key={index} className="border-b dark:border-gray-800">
                    <td className="p-3">{r.user_name}</td>
                    <td className="p-3">{r.rating}</td>
                    <td className="p-3">{r.comment || "—"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
