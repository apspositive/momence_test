import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  setCzkAmount, 
  setSelectedCurrency, 
  toggleTheme, 
  loadExchangeRates, 
  setTheme
} from '../../store/currencySlice';
import type { RootState, AppDispatch } from '../../store/store';
import { sortRates } from '../../helpers/sorting';
import { DEFAULT_CZK_AMOUNT, DEFAULT_CURRENCY, LOCAL_STORAGE_KEYS } from '../../helpers/constants';
import { ThemeEnum, SortFieldEnum, SortDirectionEnum } from '../../helpers/enums';
import { 
  applyTheme, 
  saveToLocalStorage 
} from '../../helpers/utils';
import { useExchangeRates } from '../../hooks/useExchangeRates';
import {
  ConversionResult, 
  ThemeToggle 
} from './index';
import * as S from './CurrencyConverter.styles';
import ExchangeRateTable from './ExchangeRateTable/ExchangeRateTable';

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
    // Small delay to ensure proper initialization
    const timer = setTimeout(() => {
      const savedCzkAmount = localStorage.getItem(LOCAL_STORAGE_KEYS.CZK_AMOUNT) || DEFAULT_CZK_AMOUNT;
      const savedSelectedCurrency = localStorage.getItem(LOCAL_STORAGE_KEYS.SELECTED_CURRENCY) || DEFAULT_CURRENCY;
      const savedTheme = localStorage.getItem(LOCAL_STORAGE_KEYS.THEME) === ThemeEnum.DARK ? ThemeEnum.DARK : ThemeEnum.LIGHT;
      
      dispatch(setCzkAmount(savedCzkAmount));
      dispatch(setSelectedCurrency(savedSelectedCurrency));
      dispatch(setTheme(savedTheme));
      
      // Apply theme to document
      applyTheme(savedTheme);
    }, 0);
    
    return () => clearTimeout(timer);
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
  
  // Use data from Redux store if available, otherwise from hook
  const data = exchangeRates || hookData;
  const isLoading = loading || hookLoading;
  const errorMessage = error || (hookError?.message || null);
  
  // Get sorted rates for display
  const sortedRates = data ? sortRates(data.rates, sortField, sortDirection) : [];
  
  const handleConvert = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const formatResult = (amount: number, convertedAmount: number, currency: string) => {
    return `${amount.toFixed(2)} CZK = ${convertedAmount.toFixed(2)} ${currency}`;
  };

  const handleCopyResult = () => {
    const resultText = formatResult(parseFloat(czkAmount), convertedAmount, selectedCurrency);
    navigator.clipboard.writeText(resultText);
  };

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
      <S.AppHeader>
        <S.Header>Currency Converter</S.Header>
        <ThemeToggle 
          theme={theme}
          onToggle={() => dispatch(toggleTheme())}
        />
      </S.AppHeader>
      <S.ConverterContainer>
        <S.ConverterHeader>Convert CZK to Foreign Currency</S.ConverterHeader>
        <S.Form onSubmit={handleConvert}>
          <S.FormGroup>
            <S.Label htmlFor="amount">Amount in CZK</S.Label>
            <S.Input
              id="amount"
              type="number"
              value={czkAmount}
              onChange={(e) => dispatch(setCzkAmount(e.target.value))}
              min="0"
              step="0.01"
            />
          </S.FormGroup>
          <S.FormGroup>
            <S.Label htmlFor="currency">Select Currency</S.Label>
            <S.Select
              id="currency"
              value={selectedCurrency}
              onChange={(e) => dispatch(setSelectedCurrency(e.target.value))}
            >
              {exchangeRates?.rates.map((rate) => (
                <option key={rate.code} value={rate.code}>
                  {rate.currency} ({rate.code})
                </option>
              ))}
            </S.Select>
          </S.FormGroup>
        </S.Form>
        {convertedAmount > 0 && (
          <ConversionResult 
            czkAmount={parseFloat(czkAmount)}
            convertedAmount={convertedAmount}
            selectedCurrency={selectedCurrency}
            onCopyToClipboard={handleCopyResult}
          />
        )}
      </S.ConverterContainer>
      {loading ? (
        <S.LoadingMessage>Loading exchange rates...</S.LoadingMessage>
      ) : error ? (
        <S.ErrorMessage>{error}</S.ErrorMessage>
      ) : (
        <ExchangeRateTable
          rates={sortedRates}
          selectedCurrency={selectedCurrency}
          onCurrencySelect={(code) => dispatch(setSelectedCurrency(code))}
          sortField={sortField}
          sortDirection={sortDirection}
          onSort={handleSort}
        />
      )}
      <p style={{ textAlign: 'center', color: '#666' }}>
        Rates as of: {data?.date || 'Loading...'}
      </p>
    </S.Container>
  );
};

export default CurrencyConverter;
