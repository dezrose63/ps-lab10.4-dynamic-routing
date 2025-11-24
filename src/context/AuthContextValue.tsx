import { createContext } from "react";

export type AuthContextType = {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
};

// Provide a nullable context so consumers can guard against missing provider in tests
export const AuthContext = createContext<AuthContextType | null>(null);
