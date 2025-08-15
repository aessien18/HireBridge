import React, { createContext, useContext, useState, useEffect } from "react";
import { useColorScheme as useRNColorScheme } from "react-native";

type ColorScheme = "light" | "dark";

interface ThemeContextType {
  colorScheme: ColorScheme;
  setColorScheme: (scheme: ColorScheme) => void;
  isSystemTheme: boolean;
  setIsSystemTheme: (isSystem: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = useRNColorScheme();
  const [isSystemTheme, setIsSystemTheme] = useState(true);
  const [manualColorScheme, setManualColorScheme] =
    useState<ColorScheme>("light");

  // Use system theme if enabled, otherwise use manual theme
  const colorScheme = isSystemTheme
    ? systemColorScheme ?? "light"
    : manualColorScheme;

  const setColorScheme = (scheme: ColorScheme) => {
    setManualColorScheme(scheme);
    setIsSystemTheme(false);
  };

  return (
    <ThemeContext.Provider
      value={{
        colorScheme,
        setColorScheme,
        isSystemTheme,
        setIsSystemTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useColorScheme(): ColorScheme {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    // Fallback to system color scheme if context is not available
    return useRNColorScheme() ?? "light";
  }
  return context.colorScheme;
}

export function useThemeContext() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useThemeContext must be used within a ThemeProvider");
  }
  return context;
} 