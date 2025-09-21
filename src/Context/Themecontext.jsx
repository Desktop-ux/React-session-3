import { createContext, useState } from "react";

// 1. Create the Context object
export const ThemeContext = createContext();

// 2. Create a Provider component
export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);

  // this value will be available to *any* component via useContext
  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};