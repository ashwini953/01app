// src/auth/AuthContext.jsx
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

const LS_USERS_KEY = "cn_users";       // all registered users (for demo only)
const LS_AUTH_USER_KEY = "cn_authUser"; // logged-in user session

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(LS_USERS_KEY)) || [];
  } catch {
    return [];
  }
}
function writeUsers(users) {
  localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
}
function readAuthUser() {
  try {
    return JSON.parse(localStorage.getItem(LS_AUTH_USER_KEY));
  } catch {
    return null;
  }
}
function writeAuthUser(user) {
  if (user) localStorage.setItem(LS_AUTH_USER_KEY, JSON.stringify(user));
  else localStorage.removeItem(LS_AUTH_USER_KEY);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load persisted session on first mount
  useEffect(() => {
    const existing = readAuthUser();
    if (existing) setUser(existing);
  }, []);

  const value = useMemo(() => {
    return {
      user,
      isAuthenticated: !!user,

      signup: ({ name, email, password }) => {
        const users = readUsers();
        const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
        if (exists) {
          throw new Error("Email already registered. Please log in.");
        }
        const newUser = {
          id: Date.now(),
          name: name?.trim() || email.split("@")[0],
          email: email.trim(),
          password, // ⚠️ demo only. Never store plain passwords in production.
        };
        users.push(newUser);
        writeUsers(users);
        // Auto-login after signup
        setUser(newUser);
        writeAuthUser(newUser);
      },

      login: ({ email, password }) => {
        const users = readUsers();
        const found = users.find(
          u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );
        if (!found) {
          throw new Error("Invalid email or password.");
        }
        setUser(found);
        writeAuthUser(found);
      },

      logout: () => {
        setUser(null);
        writeAuthUser(null);
      },
    };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}