import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const ThemeContext = createContext(null);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") {
      return saved === "dark";
    }
  } catch {
    // Ignore storage access failures
  }
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  return false;
};

const getInitialLanguage = () => {
  try {
    const saved = localStorage.getItem("language");
    if (saved === "en" || saved === "vi") {
      return saved;
    }
  } catch {
    // Ignore storage access failures
  }
  if (typeof navigator !== "undefined" && navigator.language) {
    return navigator.language.toLowerCase().startsWith("vi") ? "vi" : "en";
  }
  return "en";
};

// eslint-disable-next-line react/prop-types
export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(getInitialTheme);
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    const theme = isDark ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Ignore storage write failures
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.setAttribute("lang", language);
    try {
      localStorage.setItem("language", language);
    } catch {
      // Ignore storage write failures
    }
  }, [language]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event) => {
      try {
        if (!localStorage.getItem("theme")) {
          setIsDark(event.matches);
        }
      } catch {
        setIsDark(event.matches);
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === "en" ? "vi" : "en"));
  }, []);

  const contextValue = useMemo(
    () => ({
      isDark,
      language,
      toggleTheme,
      toggleLanguage,
      setLanguage,
    }),
    [isDark, language, toggleTheme, toggleLanguage]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};
