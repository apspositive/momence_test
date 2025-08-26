import { ThemeEnum } from './enums';
import { LOCAL_STORAGE_KEYS } from './constants';

// Theme Utilities
export const applyTheme = (theme: ThemeEnum): void => {
  document.documentElement.setAttribute('data-theme', theme);
};

export const saveToLocalStorage = (czkAmount: string, selectedCurrency: string, theme: ThemeEnum): void => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.CZK_AMOUNT, czkAmount);
  localStorage.setItem(LOCAL_STORAGE_KEYS.SELECTED_CURRENCY, selectedCurrency);
  localStorage.setItem(LOCAL_STORAGE_KEYS.THEME, theme);
};

// Validation Utilities
export const isValidAmount = (amount: string): boolean => {
  const num = parseFloat(amount);
  return !isNaN(num) && num >= 0;
};

// Formatting Utilities
export const formatResult = (czkAmount: number, convertedAmount: number, currencyCode: string): string => {
  return `${czkAmount.toFixed(2)} CZK = ${convertedAmount.toFixed(2)} ${currencyCode}`;
};
