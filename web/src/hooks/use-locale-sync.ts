import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export function useLocaleSync() {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Listen for language changes
    const handleLanguageChange = (lng: string) => {
      console.log('Language changed to:', lng);
      // You can add additional logic here if needed
      // For example, updating user preferences, analytics, etc.
    };

    // Add event listener for language changes
    i18n.on('languageChanged', handleLanguageChange);

    // Cleanup
    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, [i18n]);

  return {
    currentLocale: i18n.language,
    changeLanguage: i18n.changeLanguage,
  };
} 