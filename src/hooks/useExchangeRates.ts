import { useQuery } from '@tanstack/react-query';
import { fetchExchangeRates, type ExchangeRatesData } from '../services/currencyService';

export const useExchangeRates = () => {
  return useQuery<ExchangeRatesData, Error>({
    queryKey: ['exchangeRates'],
    queryFn: fetchExchangeRates,
    staleTime: 1000 * 60 * 60, // Consider data fresh for 1 hour
    refetchOnWindowFocus: false,
  });
};
