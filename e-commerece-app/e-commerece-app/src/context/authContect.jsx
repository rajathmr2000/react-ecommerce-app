import React, { createContext, useContext } from "react";
import auth from "../auth/auth.json";

const authContext = createContext();

export const AuthProvider = ({ children }) => {
  return (
    <authContext.Provider value={auth}>
      {children}
    </authContext.Provider>
  );
};

export const useAuth = () => useContext(authContext);
