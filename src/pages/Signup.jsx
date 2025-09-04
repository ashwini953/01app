// src/pages/Signup.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = e => {
    e.preventDefault();
    setError("");
    try {
      if (!form.email || !form.password) throw new Error("Email and password are required.");
      signup(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Create your account</h1>
      {error && <p className="text-red-600 mb-3">{error}</p>}
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          className="w-full border rounded p-2"
          type="text"
          name="name"
          placeholder="Full name (optional)"
          value={form.name}
          onChange={onChange}
        />
        <input
          className="w-full border rounded p-2"
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={onChange}
          required
        />
        <input
          className="w-full border rounded p-2"
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={onChange}
          required
        />
        <button className="w-full bg-orange-600 text-white rounded p-2">Sign up</button>
      </form>
      <p className="mt-3 text-sm">
        Already have an account? <Link to="/login" className="text-orange-600">Log in</Link>
      </p>
    </div>
  );
}