"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { User, Role } from "./types";
import { useRouter, usePathname } from "next/navigation";

interface AuthContextType {
  user: User | null;
  login: (role: Role, unitId?: string) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  isLoading: true,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Basic mock persistence
    const storedUser = localStorage.getItem("milma_mock_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = (role: Role, unitId?: string) => {
    const mockUser: User = {
      id: Math.random().toString(36).substring(7),
      name: role === "CITIZEN" ? "John Doe (Citizen)" : `Admin User (${role})`,
      role,
      unitId,
    };
    setUser(mockUser);
    localStorage.setItem("milma_mock_user", JSON.stringify(mockUser));
    
    if (role === "CITIZEN") {
      router.push("/portal/dashboard");
    } else {
      router.push("/admin/dashboard");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("milma_mock_user");
    router.push("/auth/login");
  };

  // Simple route guarding prototype
  useEffect(() => {
    if (!isLoading) {
      if (!user && (pathname.startsWith("/admin") || pathname.startsWith("/portal"))) {
        router.push("/auth/login");
      } else if (user && pathname.startsWith("/auth/login")) {
        router.push(user.role === "CITIZEN" ? "/portal/dashboard" : "/admin/dashboard");
      }
    }
  }, [user, isLoading, pathname, router]);

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
