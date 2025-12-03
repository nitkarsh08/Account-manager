import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);
    try {
      await login({ email, password });
      nav("/account");
    } catch (error) {
      setErr(error.message || "Login failed");
    }
  };

  return (
    <div className="card">
      <h2 className="login">Login</h2>
      {err && <div className="error">{err}</div>}
      <form onSubmit={submit}>
        <label>Email<input value={email} onChange={e => setEmail(e.target.value)} required /></label>
        <label>Password<input value={password} onChange={e => setPassword(e.target.value)} type="password" required /></label>
       <button
  type="submit"
  className="btn primary"
  onClick={() => speak("Submit")}
>
  Submit
</button>

      </form>
    </div>
  );
}
const speak = (text) => {
  const msg = new SpeechSynthesisUtterance(text);
  msg.lang = "en-US";
  window.speechSynthesis.speak(msg);
};

const handleSubmit = (e) => {
  e.preventDefault();
  speak("Submit");        // <-- Voice speaks here
  // Your form submit code...
};
<button type="submit" className="btn primary" onClick={() => speak("Submit")}>
  Submit
</button>

