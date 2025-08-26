// Theme Enum
export const ThemeEnum = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export type ThemeEnum = typeof ThemeEnum[keyof typeof ThemeEnum];

// Sort Field Enum
export const SortFieldEnum = {
  COUNTRY: 'country',
  CURRENCY: 'currency',
  CODE: 'code',
  AMOUNT: 'amount',
  RATE: 'rate',
} as const;

export type SortFieldEnum = typeof SortFieldEnum[keyof typeof SortFieldEnum];

// Sort Direction Enum
export const SortDirectionEnum = {
  ASC: 'asc',
  DESC: 'desc',
} as const;

export type SortDirectionEnum = typeof SortDirectionEnum[keyof typeof SortDirectionEnum];
