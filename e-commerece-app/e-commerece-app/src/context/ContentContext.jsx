import React, { createContext, useContext } from "react";
import language from "../config/language.json";

const ContentContext = createContext();

export const ContentProvider = ({ children }) => {
  return (
    <ContentContext.Provider value={language}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => useContext(ContentContext);
