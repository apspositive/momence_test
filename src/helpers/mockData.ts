import type { ExchangeRatesData } from '../services/currencyService';

// Mock exchange rate data for fallback when API is unreachable
export const MOCK_EXCHANGE_RATES: ExchangeRatesData = {
  date: '25 Aug 2025 (Mock Data)',
  rates: [
    { country: 'EMU', currency: 'euro', amount: 1, code: 'EUR', rate: 24.545 },
    { country: 'USA', currency: 'dollar', amount: 1, code: 'USD', rate: 20.988 },
    { country: 'GBP', currency: 'pound', amount: 1, code: 'GBP', rate: 27.123 },
    { country: 'Switzerland', currency: 'franc', amount: 1, code: 'CHF', rate: 23.456 },
    { country: 'Norway', currency: 'krone', amount: 1, code: 'NOK', rate: 2.123 },
    { country: 'Sweden', currency: 'krona', amount: 1, code: 'SEK', rate: 2.234 },
    { country: 'Russia', currency: 'ruble', amount: 100, code: 'RUB', rate: 0.234 },
    { country: 'Poland', currency: 'zloty', amount: 1, code: 'PLN', rate: 5.678 },
    { country: 'Hungary', currency: 'forint', amount: 100, code: 'HUF', rate: 0.067 },
    { country: 'Croatia', currency: 'kuna', amount: 1, code: 'HRK', rate: 3.456 },
    { country: 'Japan', currency: 'yen', amount: 100, code: 'JPY', rate: 1.567 },
    { country: 'Turkey', currency: 'lira', amount: 1, code: 'TRY', rate: 0.789 },
    { country: 'Australia', currency: 'dollar', amount: 1, code: 'AUD', rate: 15.123 },
    { country: 'Canada', currency: 'dollar', amount: 1, code: 'CAD', rate: 16.234 },
    { country: 'New Zealand', currency: 'dollar', amount: 1, code: 'NZD', rate: 13.456 },
  ],
};
