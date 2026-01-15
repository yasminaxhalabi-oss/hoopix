
import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const authContext = createContext({});

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getUser() {
      try {
        const res = await axios.get(
          "http://localhost:8000/api/auth/me",
          { withCredentials: true }
        );
        setUser(res.data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    getUser();
  }, []);

  const logout = async () => {
    await axios.post(
      "http://localhost:8000/api/auth/logout",
      {},
      { withCredentials: true }
    );
    setUser(null);
  };

  return (
    <authContext.Provider value={{ user, setUser, logout, loading }}>
      {children}
    </authContext.Provider>
  );
};

export default AuthProvider;
