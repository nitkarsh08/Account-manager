import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);
    if (pw !== confirm) {
      setErr("Passwords do not match");
      return;
    }
    try {
      await register({ name, email, password: pw });
      nav("/account");
    } catch (error) {
      setErr(error.message || "Register failed");
    }
  };

  return (
    <div className="card">
      <h2>Register</h2>
      {err && <div className="error">{err}</div>}
      <form onSubmit={submit}>
        <label>Name<input value={name} onChange={e => setName(e.target.value)} required /></label>
        <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
        <label>Password<input value={pw} onChange={e => setPw(e.target.value)} type="password" required minLength={6} /></label>
        <label>Confirm<input value={confirm} onChange={e => setConfirm(e.target.value)} type="password" required /></label>
        <button className="btn primary" type="submit">Create Account</button>
      </form>
    </div>
  );
}

const speak = (text) => {
  const msg = new SpeechSynthesisUtterance(text);
  msg.lang = "en-US";
  window.speechSynthesis.speak(msg);
};

