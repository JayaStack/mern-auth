import { createContext, useContext, useState, useEffect } from "react";
import { authService } from "../services/api";

// Create context
const AuthContext = createContext(null);

// Custom hook for easy context access
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
};

// Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true on first load (checking persistence)
  const [error, setError] = useState(null);

  // ── On mount: check if user is already logged in ──
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        // Verify token is still valid by fetching current user
        const { data } = await authService.getMe();
        setUser(data.user);
      } catch {
        // Token invalid/expired — clean up
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  // ── Register ──
  const register = async (userData) => {
    setError(null);
    try {
      const { data } = await authService.register(userData);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || "Registration failed.";
      setError(message);
      return { success: false, message };
    }
  };

  // ── Login ──
  const login = async (credentials) => {
    setError(null);
    try {
      const { data } = await authService.login(credentials);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || "Login failed.";
      setError(message);
      return { success: false, message };
    }
  };

  // ── Logout ──
  const logout = async () => {
    try {
      await authService.logout();
    } catch {
      // Ignore errors — clear client state regardless
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
      setError(null);
    }
  };

  const clearError = () => setError(null);

  const value = {
    user,
    loading,
    error,
    register,
    login,
    logout,
    clearError,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
