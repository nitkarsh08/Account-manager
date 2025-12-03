import React, { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";

export default function Account() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    setName(user?.name || "");
    setEmail(user?.email || "");
  }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    setErr(null); setMessage(null);
    try {
      const payload = { id: user.id, name, email, password: password || await getCurrentPassword(user.id) };
      await updateProfile(payload);
      setMessage("Profile updated");
      setPassword("");
    } catch (error) {
      setErr(error.message || "Update failed");
    }
  };

  async function getCurrentPassword(id) {
    const users = JSON.parse(localStorage.getItem("am_users") || "[]");
    const u = users.find(x => x.id === id);
    return u ? u.password : "";
  }

  return (
    <div className="card">
      <h2>My Account</h2>
      {message && <div className="success">{message}</div>}
      {err && <div className="error">{err}</div>}
      <form onSubmit={submit}>
        <label>Name<input value={name} onChange={e => setName(e.target.value)} required /></label>
        <label>Email<input value={email} onChange={e => setEmail(e.target.value)} type="email" required /></label>
        <label>New password (leave blank to keep)<input value={password} onChange={e => setPassword(e.target.value)} type="password" minLength={6} /></label>
        <button className="btn primary" type="submit">Save</button>
      </form>
    </div>
  );
}




