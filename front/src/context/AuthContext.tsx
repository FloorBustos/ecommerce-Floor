'use client';

import { IUserSession } from "@/types";
import { useContext, useEffect, useState, createContext, ReactNode } from "react";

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

  useEffect(() => {
    if (userData) {
      localStorage.setItem(
        "userSession",
        JSON.stringify({
          token: userData.token,
          user: userData.user,
        })
      );
    } else {
      localStorage.removeItem("userSession"); // Limpia storage al logout
    }
  }, [userData]);

  const setUserData = (data: IUserSession | null) => {
    setUserDataState(data);
  };

  useEffect(() => {
    const storedSession = localStorage.getItem("userSession");
    if (storedSession) {
      setUserDataState(JSON.parse(storedSession));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ userData, setUserData }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
