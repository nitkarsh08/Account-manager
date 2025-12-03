import React, { createContext, useContext, useState, useEffect } from "react";
import * as api from "../fakeApi";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const s = localStorage.getItem("am_auth");
    if (s) setUser(JSON.parse(s));
  }, []);

  const register = async ({ name, email, password }) => {
    const u = await api.register({ name, email, password });
    localStorage.setItem("am_auth", JSON.stringify(u));
    setUser(u);
    return u;
  };

  const login = async ({ email, password }) => {
    const u = await api.login({ email, password });
    localStorage.setItem("am_auth", JSON.stringify(u));
    setUser(u);
    return u;
  };

  const logout = () => {
    localStorage.removeItem("am_auth");
    setUser(null);
  };

  const updateProfile = async ({ id, name, email, password }) => {
    const u = await api.updateUser({ id, name, email, password });
    localStorage.setItem("am_auth", JSON.stringify(u));
    setUser(u);
    return u;
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}
