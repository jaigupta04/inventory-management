import { createContext, useContext, useState } from "react";

import { authService } from "../services/authService.js";

const AUTH_STORAGE_KEY = "inventrack-auth";

const getStoredAuth = () => {
  const stored = localStorage.getItem(AUTH_STORAGE_KEY);

  if (!stored) {
    return {
      token: null,
      user: null,
    };
  }

  try {
    return JSON.parse(stored);
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return {
      token: null,
      user: null,
    };
  }
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getStoredAuth);

  const login = async (credentials) => {
    const response = await authService.login(credentials);
    const nextAuth = response.data;

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextAuth));
    setAuth(nextAuth);

    return nextAuth;
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setAuth({
      token: null,
      user: null,
    });
  };

  const value = {
    token: auth.token,
    user: auth.user,
    isAuthenticated: Boolean(auth.token),
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}

export function getAuthToken() {
  return getStoredAuth().token;
}
