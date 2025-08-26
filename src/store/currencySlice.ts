import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { fetchExchangeRates, convertCzkToCurrency, type CurrencyRate, type ExchangeRatesData } from '../services/currencyService';
import { ThemeEnum } from '../helpers/enums';
import { DEFAULT_CZK_AMOUNT, LOCAL_STORAGE_KEYS } from '../helpers/constants';

export interface CurrencyState {
  czkAmount: string;
  selectedCurrency: string;
  theme: ThemeEnum;
  exchangeRates: ExchangeRatesData | null;
  loading: boolean;
  error: string | null;
  convertedAmount: number;
  isUsingMockData: boolean;
}

// Get initial theme from localStorage or default to LIGHT
export const getStoredTheme = (): ThemeEnum => {
  if (typeof window !== 'undefined' && window.localStorage) {
    const savedTheme = localStorage.getItem(LOCAL_STORAGE_KEYS.THEME);
    if (savedTheme === ThemeEnum.DARK) {
      return ThemeEnum.DARK;
    }
  }
  return ThemeEnum.LIGHT;
};

export const getStoredAmount = (): string => {
  if (typeof window !== 'undefined' && window.localStorage) {
    const savedAmount = localStorage.getItem(LOCAL_STORAGE_KEYS.CZK_AMOUNT);
    if (savedAmount) {
      return savedAmount;
    }
  }
  return DEFAULT_CZK_AMOUNT;
}

export const getStoredCurrency = (): string => {
  if (typeof window !== 'undefined' && window.localStorage) {
    const savedCurrency = localStorage.getItem(LOCAL_STORAGE_KEYS.SELECTED_CURRENCY);
    if (savedCurrency) {
      return savedCurrency;
    }
  }
  return DEFAULT_CZK_AMOUNT;
};

const initialState: CurrencyState = {
  czkAmount: getStoredAmount(),
  selectedCurrency: getStoredCurrency(),
  theme: getStoredTheme(),
  exchangeRates: null,
  loading: false,
  error: null,
  convertedAmount: 0,
  isUsingMockData: false,
};

export const loadExchangeRates = createAsyncThunk(
  'currency/loadExchangeRates',
  async () => {
    const data = await fetchExchangeRates();
    // Check if we're using mock data by looking at the date
    const isUsingMockData = data.date.includes('(Mock Data)');
    return { data, isUsingMockData };
  }
);

const currencySlice = createSlice({
  name: 'currency',
  initialState,
  reducers: {
    setCzkAmount: (state, action: PayloadAction<string>) => {
      state.czkAmount = action.payload;
      // Recalculate converted amount when CZK amount changes
      if (state.exchangeRates?.rates) {
        const amount = parseFloat(action.payload);
        if (!isNaN(amount) && amount >= 0) {
          const rate = state.exchangeRates.rates.find((r: CurrencyRate) => r.code === state.selectedCurrency);
          if (rate) {
            state.convertedAmount = convertCzkToCurrency(amount, rate);
          }
        } else {
          state.convertedAmount = 0;
        }
      }
    },
    setSelectedCurrency: (state, action: PayloadAction<string>) => {
      state.selectedCurrency = action.payload;
      // Recalculate converted amount when selected currency changes
      if (state.exchangeRates?.rates && state.czkAmount) {
        const amount = parseFloat(state.czkAmount);
        if (!isNaN(amount) && amount >= 0) {
          const rate = state.exchangeRates.rates.find((r: CurrencyRate) => r.code === action.payload);
          if (rate) {
            state.convertedAmount = convertCzkToCurrency(amount, rate);
          }
        } else {
          state.convertedAmount = 0;
        }
      }
    },
    setTheme: (state, action: PayloadAction<ThemeEnum>) => {
      state.theme = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === ThemeEnum.LIGHT ? ThemeEnum.DARK : ThemeEnum.LIGHT;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadExchangeRates.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadExchangeRates.fulfilled, (state, action) => {
        state.loading = false;
        state.exchangeRates = action.payload.data;
        state.isUsingMockData = action.payload.isUsingMockData;
        // Recalculate converted amount when exchange rates are loaded
        if (state.czkAmount && state.selectedCurrency) {
          const amount = parseFloat(state.czkAmount);
          if (!isNaN(amount) && amount >= 0) {
            const rate = action.payload.data.rates.find((r: CurrencyRate) => r.code === state.selectedCurrency);
            if (rate) {
              state.convertedAmount = convertCzkToCurrency(amount, rate);
            }
          }
        }
      })
      .addCase(loadExchangeRates.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load exchange rates';
        // Even in case of rejection, we should have fallen back to mock data
        state.isUsingMockData = true;
      });
  },
});

export const { setCzkAmount, setSelectedCurrency, setTheme, toggleTheme } = currencySlice.actions;

export default currencySlice.reducer;
