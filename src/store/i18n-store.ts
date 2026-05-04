"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type Locale = "en" | "zh";

interface I18nStore {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export const useI18nStore = create<I18nStore>()(
  persist(
    (set) => ({
      locale: "en",
      setLocale: (locale: Locale) => set({ locale }),
    }),
    {
      name: "hualing-locale",
    }
  )
);
