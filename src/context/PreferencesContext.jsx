// /context/PreferencesContext.jsx
import React, { createContext, useState } from "react";

export const PreferencesContext = createContext();

export const PreferencesProvider = ({ children }) => {
  const [theme, setTheme] = useState("light"); // or 'dark'
  const [units, setUnits] = useState("metric"); // or 'imperial'

  return (
    <PreferencesContext.Provider value={{ theme, setTheme, units, setUnits }}>
      {children}
    </PreferencesContext.Provider>
  );
};
