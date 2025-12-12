import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";
import SidebarAdmin from "../../Components/SidebarAdmin";

export default function UsersList() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  

  const loadUser = async () => {
    try {
      const res = await api.get(`/admin/users/${id}`);
      setUser(res.data.user);
    } catch {
      alert("Failed to load user");
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <div className="flex min-h-screen">
      

      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">User Details</h1>

        {!user ? (
          <p>Loading...</p>
        ) : (
          <div className="bg-white p-6 rounded-xl shadow dark:bg-gray-900">
            <Detail label="Name" value={user.name} />
            <Detail label="Email" value={user.email} />
            <Detail label="Address" value={user.address} />
            <Detail label="Role" value={user.role} />
            {user.average_rating && (
              <Detail label="Owner Rating" value={user.average_rating} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="mb-3">
      <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </div>
  );
}
