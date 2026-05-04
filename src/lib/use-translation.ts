"use client";

import { useI18nStore } from "@/store/i18n-store";
import en from "@/i18n/en.json";
import zh from "@/i18n/zh.json";

const translations = { en, zh } as const;

type NestedKeyOf<T> = T extends object
  ? {
      [K in keyof T & string]: T[K] extends object
        ? `${K}` | `${K}.${NestedKeyOf<T[K]>}`
        : `${K}`;
    }[keyof T & string]
  : never;

type TranslationKey = NestedKeyOf<typeof en>;

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const keys = path.split(".");
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === "object" && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return path;
    }
  }
  return typeof current === "string" ? current : path;
}

export function useTranslation() {
  const locale = useI18nStore((s) => s.locale);
  const t = (key: string): string => {
    return getNestedValue(
      translations[locale] as unknown as Record<string, unknown>,
      key
    );
  };
  return { t, locale };
}
