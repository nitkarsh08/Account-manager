// inside Nav.jsx - sketch only
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Nav() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">AccountManager</Link>
      </div>
      <button className="hamburger" onClick={()=>setOpen(!open)} aria-expanded={open}>
        ☰
      </button>
      <div className={`nav-right ${open ? 'open' : ''}`}>
        {user ? (
          <>
            <span className="hello">Hi, {user.name}</span>
            <Link to="/account" onClick={()=>setOpen(false)} className="btn">Account</Link>
            <button onClick={()=>{ logout(); setOpen(false); }} className="btn ghost">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" onClick={()=>setOpen(false)} className="btn">Login</Link>
            <Link to="/register" onClick={()=>setOpen(false)} className="btn primary">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
