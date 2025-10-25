import React, { useState } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./components/AdminDashboard";
import AdminDashboardSimple from "./components/AdminDashboardSimple";
import UserDashboard from "./components/UserDashboard";

const AppContent: React.FC = () => {
  const { user, logout } = useAuth();
  const [showLogin, setShowLogin] = useState(true);

  if (user) {
    // Role-based routing
    if (user.role === "admin") {
      return <AdminDashboardSimple />;
    } else {
      return <UserDashboard />;
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="w-full">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 p-8">
          <div className="text-center mb-8">
            <h1
              className="text-4xl font-bold text-gray-900 mb-2"
              style={{ fontFamily: "serif" }}
            >
              E-commerce App
            </h1>
            <p className="text-gray-600 text-lg">
              {showLogin ? "Sign in to your account" : "Create your account"}
            </p>
          </div>

          <div className="flex justify-center">
            <div className="flex border border-gray-300 rounded-md overflow-hidden">
              <button
                onClick={() => setShowLogin(true)}
                className={`px-6 py-2 text-sm font-medium transition-colors ${
                  showLogin
                    ? "bg-gray-100 text-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setShowLogin(false)}
                className={`px-6 py-2 text-sm font-medium transition-colors ${
                  !showLogin
                    ? "bg-gray-100 text-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          <div className="">{showLogin ? <LoginForm /> : <RegisterForm />}</div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
