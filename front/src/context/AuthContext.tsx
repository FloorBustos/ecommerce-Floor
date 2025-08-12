'use client';

import { IUserSession } from "@/types";
import { useContext, useEffect, useState, createContext, ReactNode } from "react";
import Cookies from "js-cookie";

export interface IAuthContextProps {
  userData: IUserSession | null;
  setUserData: (userData: IUserSession | null) => void;
}

export const AuthContext = createContext<IAuthContextProps>({
  userData: null,
  setUserData: () => {},
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [userData, setUserDataState] = useState<IUserSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cookieSession = Cookies.get("userSession");
    if (cookieSession) {
      setUserDataState(JSON.parse(cookieSession));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (userData) {
      const sessionString = JSON.stringify({ token: userData.token, user: userData.user });
      localStorage.setItem("userSession", sessionString);
      Cookies.set("userSession", sessionString, { path: "/" });
    } else {
      localStorage.removeItem("userSession");
      Cookies.remove("userSession", { path: "/" });
    }
  }, [userData]);

  if (loading) {
    return null; // Podés poner un loader acá si querés
  }

  return (
    <AuthContext.Provider value={{ userData, setUserData: setUserDataState }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
