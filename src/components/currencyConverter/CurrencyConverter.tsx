import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useExchangeRates } from '../../hooks/useExchangeRates';
import { 
  setCzkAmount, 
  setSelectedCurrency, 
  toggleTheme, 
  loadExchangeRates 
} from '../../store/currencySlice';
import type { RootState, AppDispatch } from '../../store/store';
import { sortRates } from '../../helpers/sorting';
import { applyTheme, saveToLocalStorage } from '../../helpers/utils';
import { DEFAULT_CZK_AMOUNT, DEFAULT_CURRENCY } from '../../helpers/constants';
import { ThemeEnum, SortFieldEnum, SortDirectionEnum } from '../../helpers/enums';
import { 
  ExchangeRateTable, 
  CurrencyConverterForm, 
  ConversionResult, 
  ThemeToggle 
} from './index';
import * as S from './CurrencyConverter.styles';

const CurrencyConverter: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { czkAmount, selectedCurrency, theme, convertedAmount, exchangeRates, loading, error } = useSelector((state: RootState) => state.currency);
  
  const { data: hookData, isLoading: hookLoading, error: hookError } = useExchangeRates();
  
  // Sorting state
  const [sortField, setSortField] = useState<SortFieldEnum>(SortFieldEnum.COUNTRY);
  const [sortDirection, setSortDirection] = useState<SortDirectionEnum>(SortDirectionEnum.ASC);
  
  // Load exchange rates on component mount
  useEffect(() => {
    dispatch(loadExchangeRates());
  }, [dispatch]);
  
  // Load initial values from localStorage or use defaults
  useEffect(() => {
    const savedCzkAmount = localStorage.getItem('czkAmount') || DEFAULT_CZK_AMOUNT;
    const savedSelectedCurrency = localStorage.getItem('selectedCurrency') || DEFAULT_CURRENCY;
    const savedTheme = localStorage.getItem('theme') === 'dark' ? ThemeEnum.DARK : ThemeEnum.LIGHT;
    dispatch(setCzkAmount(savedCzkAmount));
    dispatch(setSelectedCurrency(savedSelectedCurrency));
    
    // Apply theme to document
    applyTheme(savedTheme);
  }, [dispatch]);
  
  // Save values to localStorage when they change
  useEffect(() => {
    saveToLocalStorage(czkAmount, selectedCurrency, theme);
    applyTheme(theme);
  }, [czkAmount, selectedCurrency, theme]);
  
  // Handle sorting
  const handleSort = (field: SortFieldEnum) => {
    if (sortField === field) {
      // Toggle direction if clicking the same field
      setSortDirection(sortDirection === SortDirectionEnum.ASC ? SortDirectionEnum.DESC : SortDirectionEnum.ASC);
    } else {
      // Set new field with ascending direction
      setSortField(field);
      setSortDirection(SortDirectionEnum.ASC);
    }
  };
  
  // Handle currency selection
  const handleCurrencySelect = (code: string) => {
    dispatch(setSelectedCurrency(code));
  };
  
  // Handle amount change
  const handleAmountChange = (amount: string) => {
    dispatch(setCzkAmount(amount));
  };
  
  // Handle currency change
  const handleCurrencyChange = (code: string) => {
    dispatch(setSelectedCurrency(code));
  };
  
  // Handle copy to clipboard
  const handleCopyToClipboard = () => {
    const resultText = `${parseFloat(czkAmount).toFixed(2)} CZK = ${convertedAmount.toFixed(2)} ${selectedCurrency}`;
    navigator.clipboard.writeText(resultText);
  };
  
  // Use data from Redux store if available, otherwise from hook
  const data = exchangeRates || hookData;
  const isLoading = loading || hookLoading;
  const errorMessage = error || (hookError?.message || null);
  
  // Get sorted rates for display
  const sortedRates = data ? sortRates(data.rates, sortField, sortDirection) : [];
  
  if (isLoading) {
    return <S.LoadingMessage>Loading exchange rates...</S.LoadingMessage>;
  }
  
  if (errorMessage) {
    return (
      <S.ErrorMessage>
        Error loading exchange rates: {errorMessage}
      </S.ErrorMessage>
    );
  }
  
  return (
    <S.Container>
      <S.Header>Currency Converter</S.Header>
      
      <CurrencyConverterForm
        czkAmount={czkAmount}
        selectedCurrency={selectedCurrency}
        exchangeRates={data?.rates || []}
        onAmountChange={handleAmountChange}
        onCurrencyChange={handleCurrencyChange}
      />
      
      <ConversionResult
        czkAmount={parseFloat(czkAmount)}
        convertedAmount={convertedAmount}
        selectedCurrency={selectedCurrency}
        onCopyToClipboard={handleCopyToClipboard}
      />
      
      <h2>Current Exchange Rates</h2>
      <ExchangeRateTable
        rates={sortedRates}
        selectedCurrency={selectedCurrency}
        onCurrencySelect={handleCurrencySelect}
        sortField={sortField}
        sortDirection={sortDirection}
        onSort={handleSort}
      />
      
      {data && (
        <p style={{ textAlign: 'center', color: '#666' }}>
          Rates as of: {data.date}
        </p>
      )}
      
      <ThemeToggle 
        theme={theme}
        onToggle={() => dispatch(toggleTheme())}
      />
    </S.Container>
  );
};

export default CurrencyConverter;
