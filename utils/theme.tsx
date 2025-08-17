import {
  DarkTheme as NavDark,
  DefaultTheme as NavLight,
  Theme,
} from "@react-navigation/native";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Accessible color palettes
export const LightTheme: Theme = {
  ...NavLight,
  colors: {
    ...NavLight.colors,
    background: "#F8FAFC", // slate-50
    card: "#FFFFFF",
    text: "#0F172A", // slate-900
    border: "#E5E7EB", // gray-200
    primary: "#2563EB", // blue-600
    notification: NavLight.colors.notification,
  },
};

export const DarkTheme: Theme = {
  ...NavDark,
  colors: {
    ...NavDark.colors,
    background: "#0F172A", // slate-900
    card: "#111827", // gray-900
    text: "#E5E7EB", // gray-200
    border: "#334155", // slate-700
    primary: "#3B82F6", // blue-500
    notification: NavDark.colors.notification,
  },
};

type ThemePreference = "system" | "light" | "dark";

type Ctx = {
  pref: ThemePreference;
  setPref: (p: ThemePreference) => void;
  theme: Theme;
  isDark: boolean;
};

const THEME_KEY = "THEME_PREF_V1";
const ThemeCtx = createContext<Ctx | null>(null);

export function ThemeProviderApp({ children }: { children: React.ReactNode }) {
  const system = useColorScheme(); // "light" | "dark" | null
  const [pref, setPrefState] = useState<ThemePreference>("system");

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark" || saved === "system") {
        setPrefState(saved);
      }
    })();
  }, []);

  const setPref = (p: ThemePreference) => {
    setPrefState(p);
    AsyncStorage.setItem(THEME_KEY, p).catch(() => {});
  };

  const isDark = useMemo(() => {
    if (pref === "light") return false;
    if (pref === "dark") return true;
    return system === "dark";
  }, [pref, system]);

  const theme = isDark ? DarkTheme : LightTheme;

  const value = useMemo(() => ({ pref, setPref, theme, isDark }), [pref, isDark, theme]);

  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

export function useAppTheme() {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error("useAppTheme must be used inside ThemeProviderApp");
  return ctx;
}
