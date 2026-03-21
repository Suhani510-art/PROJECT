import { createContext, useContext, ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface AuthContextType {
  isLoggedIn: boolean;
  user: { name: string; email: string } | null;
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  user: null,
  login: () => {},
  signup: () => {},
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const stored = localStorage.getItem("user");
  const user = stored ? JSON.parse(stored) : null;
  const isLoggedIn = !!user;

  const login = (email: string, _password: string) => {
    const userData = { name: email.split("@")[0], email };
    localStorage.setItem("user", JSON.stringify(userData));
    window.location.href = "/dashboard";
  };

  const signup = (name: string, email: string, _password: string) => {
    const userData = { name, email };
    localStorage.setItem("user", JSON.stringify(userData));
    window.location.href = "/dashboard";
  };

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
