import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Nav() {
  const { user, logout } = useAuth();
  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">AccountManager</Link>
      </div>
      <div className="nav-right">
        {user ? (
          <>
            <span className="hello">Hi, {user.name}</span>
            <Link to="/account" className="btn">Account</Link>
            <button onClick={logout} className="btn ghost">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn">Login</Link>
            <Link to="/register" className="btn primary">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
