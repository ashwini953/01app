// src/pages/Dashboard.jsx
import { useAuth } from "../auth/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
      <p className="text-gray-700">Welcome, <span className="font-semibold">{user?.name || user?.email}</span>!</p>

      {/* Example: content that only logged-in users can see */}
      <div className="mt-6 border rounded p-4">
        <h2 className="text-xl font-semibold mb-2">Your Courses</h2>
        <p className="text-sm text-gray-600">This section is protected.</p>
      </div>
    </div>
  );
}