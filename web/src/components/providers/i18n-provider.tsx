"use client";

import { useEffect } from 'react';
import "~/i18n"; // Initialize i18n
import { useLocaleSync } from '~/hooks/use-locale-sync';

export function I18nProvider({ children }: { children: React.ReactNode }) {
  // Use the locale sync hook
  useLocaleSync();

  useEffect(() => {
    // i18n is initialized in the import above
  }, []);

  return <>{children}</>;
} 