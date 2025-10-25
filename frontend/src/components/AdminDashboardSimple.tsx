import React from "react";
import { useAuth } from "../contexts/AuthContext";

const AdminDashboardSimple: React.FC = () => {
  const { user, logout } = useAuth();

  console.log("AdminDashboardSimple rendering, user:", user);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Admin Dashboard (Simple)
        </h1>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">User Info</h2>
          <p>
            <strong>Name:</strong> {user?.firstName} {user?.lastName}
          </p>
          <p>
            <strong>Email:</strong> {user?.email}
          </p>
          <p>
            <strong>Role:</strong> {user?.role}
          </p>
          <p>
            <strong>Active:</strong> {user?.isActive ? "Yes" : "No"}
          </p>
        </div>

        <div className="mt-6">
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardSimple;
