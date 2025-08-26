import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import CurrencyConverter from '../components/currencyConverter/CurrencyConverter';
import currencyReducer, { loadExchangeRates } from '../store/currencySlice';
import type { CurrencyState } from '../store/currencySlice';
// import { store } from '../store/store';
import { ThemeEnum } from '../helpers/enums';


// Mock the API response
const mockExchangeRatesData = `25 Aug 2025 #164
Country|Currency|Amount|Code|Rate
EMU|euro|1|EUR|24.545
USA|dollar|1|USD|20.988`;

global.fetch = jest.fn();

// Mock only the loadExchangeRates thunk to avoid actual API calls
jest.mock('../store/currencySlice', () => ({
  __esModule: true,
  ...jest.requireActual('../store/currencySlice'),
  loadExchangeRates: jest.fn(() => ({
    type: 'currency/loadExchangeRates/fulfilled',
    payload: {
      date: '25 Aug 2025',
      rates: [
        { country: 'EMU', currency: 'euro', amount: 1, code: 'EUR', rate: 24.545 },
        { country: 'USA', currency: 'dollar', amount: 1, code: 'USD', rate: 20.988 }
      ]
    }
  })),
}));

// Mock the useExchangeRates hook to avoid actual API calls
jest.mock('../hooks/useExchangeRates', () => ({
  useExchangeRates: () => ({
    data: null,
    isLoading: false,
    error: null,
  }),
}));

// Removed unused mockStore function

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

interface PreloadedState {
  currency?: Partial<CurrencyState>;
}

const renderWithProviders = (preloadedState?: PreloadedState) => {
  const store = configureStore({
    reducer: {
      currency: currencyReducer,
    },
    preloadedState: {
      currency: {
        czkAmount: '1000',
        selectedCurrency: 'EUR',
        theme: ThemeEnum.LIGHT,
        exchangeRates: {
          date: '25 Aug 2025',
          rates: [
            { country: 'EMU', currency: 'euro', amount: 1, code: 'EUR', rate: 24.545 },
            { country: 'USA', currency: 'dollar', amount: 1, code: 'USD', rate: 20.988 }
          ]
        },
        loading: false,
        error: null,
        convertedAmount: 40.74,
        ...preloadedState,
      }
    },
  });
  
  return render(
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <CurrencyConverter />
      </QueryClientProvider>
    </Provider>
  );
};

describe('CurrencyConverter', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockResolvedValue({
      text: () => Promise.resolve(mockExchangeRatesData),
    });
    
    // Clear mock calls before each test
    (loadExchangeRates as unknown as jest.Mock).mockClear();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render the component with default values', async () => {
    renderWithProviders();
    
    // Check if the header is rendered
    expect(screen.getByText('Currency Converter')).toBeInTheDocument();
    
    // Check if the converter form is rendered
    expect(screen.getByLabelText('Amount in CZK')).toBeInTheDocument();
    expect(screen.getByLabelText('Select Currency')).toBeInTheDocument();
    
    // Check if the conversion result is displayed
    expect(screen.getByText('1000.00 CZK = 40.74 EUR')).toBeInTheDocument();
  });

  it('should update CZK amount when input changes', async () => {
    renderWithProviders();
    
    const amountInput = screen.getByLabelText('Amount in CZK') as HTMLInputElement;
    fireEvent.change(amountInput, { target: { value: '2000' } });
    
    expect(amountInput.value).toBe('2000');
  });

  it('should update selected currency when select changes', async () => {
    renderWithProviders();
    
    const currencySelect = screen.getByLabelText('Select Currency') as HTMLSelectElement;
    fireEvent.change(currencySelect, { target: { value: 'USD' } });
    
    expect(currencySelect.value).toBe('USD');
  });

  it('should toggle theme when theme button is clicked', async () => {
    renderWithProviders();
    
    const themeButton = screen.getByRole('button', { name: /Switch to Dark Theme/i });
    fireEvent.click(themeButton);
    
    // The button text should change after clicking
    expect(screen.getByRole('button', { name: /Switch to Light Theme/i })).toBeInTheDocument();
  });

  it('should display exchange rates table', async () => {
    renderWithProviders();
    
    // Check if the table headers are rendered
    expect(screen.getByText('Country ↑')).toBeInTheDocument();
    expect(screen.getByText('Currency')).toBeInTheDocument();
    expect(screen.getByText('Code')).toBeInTheDocument();
    expect(screen.getByText('Amount')).toBeInTheDocument();
    expect(screen.getByText('Rate (CZK)')).toBeInTheDocument();
    
    // Check if the table data is rendered
    const rows = screen.getAllByRole('row');
    const firstDataRow = rows[1]; // Skip header row
    const secondDataRow = rows[2];
    
    expect(firstDataRow).toHaveTextContent('EMU');
    expect(firstDataRow).toHaveTextContent('euro');
    expect(firstDataRow).toHaveTextContent('EUR');
    expect(firstDataRow).toHaveTextContent('1');
    expect(firstDataRow).toHaveTextContent('24.545');
    
    expect(secondDataRow).toHaveTextContent('USA');
    expect(secondDataRow).toHaveTextContent('dollar');
    expect(secondDataRow).toHaveTextContent('USD');
    expect(secondDataRow).toHaveTextContent('1');
    expect(secondDataRow).toHaveTextContent('20.988');
  });

  it('should sort table data when header is clicked', async () => {
    renderWithProviders();
    
    // Initially, the first row should be EMU (default sort by country ascending)
    const rows = screen.getAllByRole('row');
    const firstDataRow = rows[1]; // Skip header row
    const secondDataRow = rows[2];
    
    expect(firstDataRow).toHaveTextContent('EMU');
    expect(secondDataRow).toHaveTextContent('USA');
    
    // Click on the Country header to sort by country (should toggle to descending)
    const countryHeader = screen.getByText('Country ↑');
    fireEvent.click(countryHeader);
    
    // After sorting, the first row should be USA (alphabetically last)
    const rowsAfterFirstClick = screen.getAllByRole('row');
    const firstDataRowAfterFirstClick = rowsAfterFirstClick[1]; // Skip header row
    expect(firstDataRowAfterFirstClick).toHaveTextContent('USA');
    
    // Click again to sort in ascending order
    fireEvent.click(countryHeader);
    
    // After sorting, the first row should be EMU (alphabetically first)
    const rowsAfterSecondClick = screen.getAllByRole('row');
    const firstDataRowAfterSecondClick = rowsAfterSecondClick[1]; // Skip header row
    expect(firstDataRowAfterSecondClick).toHaveTextContent('EMU');
  });
});
