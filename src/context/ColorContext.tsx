"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { hexToRGBA } from "@/lib/utils/color";

type ColorPreferences = {
  heroSurface: string | null;
  cardSurface: string | null;
  siteBackground: string | null;
};

type ColorContextValue = {
  colors: ColorPreferences;
  setHeroSurfaceColor: (color: string) => void;
  setCardSurfaceColor: (color: string) => void;
  setSiteBackgroundColor: (color: string) => void;
};

const STORAGE_KEY = "argedik-color-preferences";

export const DEFAULT_THEME_COLORS = {
  heroSurface: "#fffdfa",
  cardSurface: "#fffdfa",
  siteBackground: "#f6f2ec",
};

const DEFAULT_PREFERENCES: ColorPreferences = {
  heroSurface: null,
  cardSurface: null,
  siteBackground: null,
};

const ColorContext = createContext<ColorContextValue | undefined>(undefined);

export const ColorProvider = ({ children }: { children: React.ReactNode }) => {
  const [colors, setColors] = useState<ColorPreferences>(DEFAULT_PREFERENCES);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as ColorPreferences;
        setColors({ ...DEFAULT_PREFERENCES, ...parsed });
      }
    } catch (error) {
      console.warn("Color preferences load failed", error);
    } finally {
      setHasHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hasHydrated || typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(colors));
  }, [colors, hasHydrated]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;

    const cardColor = colors.cardSurface ?? DEFAULT_THEME_COLORS.cardSurface;
    root.style.setProperty("--surface", cardColor);
    root.style.setProperty("--surface-soft", hexToRGBA(cardColor, 0.85));

    const backgroundColor = colors.siteBackground ?? DEFAULT_THEME_COLORS.siteBackground;
    root.style.setProperty("--bg-primary", backgroundColor);
  }, [colors.cardSurface, colors.siteBackground]);

  const setHeroSurfaceColor = (color: string) => setColors((prev) => ({ ...prev, heroSurface: color }));
  const setCardSurfaceColor = (color: string) => setColors((prev) => ({ ...prev, cardSurface: color }));
  const setSiteBackgroundColor = (color: string) =>
    setColors((prev) => ({ ...prev, siteBackground: color }));

  const value = useMemo(
    () => ({
      colors,
      setHeroSurfaceColor,
      setCardSurfaceColor,
      setSiteBackgroundColor,
    }),
    [colors],
  );

  return <ColorContext.Provider value={value}>{children}</ColorContext.Provider>;
};

export const useColorContext = () => {
  const context = useContext(ColorContext);
  if (!context) {
    throw new Error("useColorContext must be used within ColorProvider");
  }
  return context;
};
