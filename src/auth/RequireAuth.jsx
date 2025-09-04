
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

function RequireAuth({ children }) {
  const { user } = useAuth();

  if (!user) {
    // if user not logged in, redirect to login page
    return <Navigate to="/login" replace />;
  }

  // if logged in, show the requested component
  return children;
}

export default RequireAuth;