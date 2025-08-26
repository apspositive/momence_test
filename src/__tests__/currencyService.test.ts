import { convertCzkToCurrency } from '../services/currencyService';

describe('currencyService', () => {
  describe('convertCzkToCurrency', () => {
    it('should correctly convert CZK to another currency', () => {
      // Example: 1 EUR = 24.545 CZK
      const rate = {
        country: 'EMU',
        currency: 'euro',
        amount: 1,
        code: 'EUR',
        rate: 24.545
      };
      
      const result = convertCzkToCurrency(1000, rate);
      // 1000 CZK should equal approximately 40.74 EUR
      expect(result).toBeCloseTo(40.74, 2);
    });
    
    it('should handle different amounts correctly', () => {
      // Example: 100 HUF = 6.176 CZK
      const rate = {
        country: 'Hungary',
        currency: 'forint',
        amount: 100,
        code: 'HUF',
        rate: 6.176
      };
      
      const result = convertCzkToCurrency(1000, rate);
      // 1000 CZK should equal approximately 16191.71 HUF
      expect(result).toBeCloseTo(16191.71, 2);
    });
  });
});
