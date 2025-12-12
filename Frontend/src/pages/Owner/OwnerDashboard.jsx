import { useEffect, useState } from "react";
import api from "../../api/axios";
import SidebarOwner from "../../Components/SidebarOwner";

export default function OwnerDashboard() {
  const [data, setData] = useState(null);

  const fetchData = async () => {
    try {
      const res = await api.post("/owner/storeAverage");
      setData(res.data);
    } catch (err) {
      alert("Failed to fetch dashboard data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
   <div className="flex min-h-screen bg-gray-100 dark:bg-gray-950 pt-20 lg:pt-0">
  <SidebarOwner />

  <div className="flex-1 p-8">
    <h1 className="text-3xl font-semibold mb-6 dark:text-gray-100">
      Owner Dashboard
    </h1>
        {!data ? (
          <p className="text-gray-700 dark:text-gray-300">Loading...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            <div className="p-6 bg-white dark:bg-gray-900 shadow rounded-xl">
              <h2 className="text-gray-600 dark:text-gray-300">Store Name</h2>
              <p className="text-2xl font-bold mt-2">{data.store_name}</p>
            </div>

            <div className="p-6 bg-white dark:bg-gray-900 shadow rounded-xl">
              <h2 className="text-gray-600 dark:text-gray-300">Average Rating</h2>
              <p className="text-4xl font-bold mt-2 text-yellow-500">
                {Number(data.average_rating || 0).toFixed(1)}
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-gray-900 shadow rounded-xl">
              <h2 className="text-gray-600 dark:text-gray-300">Total Ratings</h2>
              <p className="text-4xl font-bold mt-2">{data.total_ratings}</p>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
