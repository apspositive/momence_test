const CNB_API_URL = 'https://www.cnb.cz/en/financial-markets/foreign-exchange-market/central-bank-exchange-rate-fixing/central-bank-exchange-rate-fixing/daily.txt';

export interface CurrencyRate {
  country: string;
  currency: string;
  amount: number;
  code: string;
  rate: number;
}

export interface ExchangeRatesData {
  date: string;
  rates: CurrencyRate[];
}

export const fetchExchangeRates = async (): Promise<ExchangeRatesData> => {
  try {
    const response = await fetch(CNB_API_URL);
    const text = await response.text();
    
    // Parse the text data
    const lines = text.trim().split('\n');
    
    // Extract date from the first line
    const dateLine = lines[0];
    const dateMatch = dateLine.match(/\d{1,2}\s+\w+\s+\d{4}/);
    const date = dateMatch ? dateMatch[0] : 'Unknown date';
    
    // Parse currency rates (skip first two lines which are headers)
    const rates: CurrencyRate[] = [];
    
    for (let i = 2; i < lines.length; i++) {
      const line = lines[i];
      const parts = line.split('|');
      
      if (parts.length === 5) {
        rates.push({
          country: parts[0],
          currency: parts[1],
          amount: parseInt(parts[2], 10),
          code: parts[3],
          rate: parseFloat(parts[4]),
        });
      }
    }
    
    return { date, rates };
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    throw new Error('Failed to fetch exchange rates');
  }
};

export const convertCzkToCurrency = (czkAmount: number, rate: CurrencyRate): number => {
  // Convert CZK to target currency
  // Formula: (CZK amount / rate) * amount
  return (czkAmount / rate.rate) * rate.amount;
};
