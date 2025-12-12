import { useEffect, useState } from "react";
import api from "../../api/axios";
import SidebarAdmin from "../../Components/SidebarAdmin";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  const loadStats = async () => {
    try {
      const res = await api.get("/admin/dashboard");
      setStats(res.data);
    } catch {
      alert("Failed to load dashboard data");
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <div className="flex min-h-screen">

      <div className="flex-1  p-8">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        {!stats ? (
          <p>Loading...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <Card title="Total Users" value={stats.total_users} />
            <Card title="Total Stores" value={stats.total_stores} />
            <Card title="Total Ratings" value={stats.total_ratings} />

          </div>
        )}
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="p-6 bg-white rounded-xl shadow-lg dark:bg-gray-900">
      <h2 className="text-gray-600 dark:text-gray-400">{title}</h2>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}
