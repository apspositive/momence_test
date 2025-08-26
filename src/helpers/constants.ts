// API Constants
export const CNB_API_URL = 'https://www.cnb.cz/en/financial-markets/foreign-exchange-market/central-bank-exchange-rate-fixing/central-bank-exchange-rate-fixing/daily.txt';

// Local Storage Keys
export const LOCAL_STORAGE_KEYS = {
  CZK_AMOUNT: 'czkAmount',
  SELECTED_CURRENCY: 'selectedCurrency',
  THEME: 'theme',
} as const;

// Default Values
export const DEFAULT_CZK_AMOUNT = '1000';
export const DEFAULT_CURRENCY = 'EUR';
