import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("club_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem("club_user", JSON.stringify(user));
      if (user.token) {
        localStorage.setItem("club_token", user.token);
      }
    } else {
      localStorage.removeItem("club_user");
      localStorage.removeItem("club_token");
    }
  }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    const response = await api.post("/auth/login", { email, password });
    setUser(response.data);
    setLoading(false);
    return response.data;
  };

  const signup = async (name, email, password) => {
    setLoading(true);
    const response = await api.post("/auth/register", {
      name,
      email,
      password,
    });
    setUser(response.data);
    setLoading(false);
    return response.data;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
