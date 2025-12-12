import { useState } from "react";
import { useSelector } from "react-redux";
import api from "../../api/axios";
import SidebarOwner from "../../Components/SidebarOwner";

export default function OwnerProfile() {
  const { user } = useSelector((state) => state.auth);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const updatePassword = async () => {
    if (!currentPassword || !newPassword) {
      alert("Both fields are required");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/updatePassword", {
        currentPassword,
        newPassword,
      });

      alert("Password updated successfully!");
      setCurrentPassword("");
      setNewPassword("");

    } catch (error) {
      alert(error.response?.data?.error || "Password update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-950 pt-20 lg:pt-0">
  <SidebarOwner />

  <div className="flex-1 p-8">
    <h1 className="text-3xl font-semibold mb-6 dark:text-gray-100">
      Owner Profile
    </h1>

        
        <div className="bg-white dark:bg-gray-900 shadow rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 dark:text-gray-100">Your Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ProfileItem label="Name" value={user?.name} />
            <ProfileItem label="Email" value={user?.email} />
            <ProfileItem label="Address" value={user?.address} />
            <ProfileItem label="Role" value={user?.role} />
          </div>
        </div>

        
        <div className="bg-white dark:bg-gray-900 shadow rounded-xl p-6 max-w-lg w-full">
          <h2 className="text-xl font-semibold mb-4 dark:text-gray-100">Update Password</h2>

          <div className="flex flex-col gap-4">
            <input
              type="password"
              className="p-3 rounded-lg border dark:bg-gray-800 w-full"
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />

            <input
              type="password"
              className="p-3 rounded-lg border dark:bg-gray-800 w-full"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <button
              onClick={updatePassword}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileItem({ label, value }) {
  return (
    <div className="p-3 border-b dark:border-gray-700">
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        {value || "—"}
      </p>
    </div>
  );
}
