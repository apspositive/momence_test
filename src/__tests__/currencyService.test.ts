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
      // 1000 CZK to EUR where 1 EUR = 24.545 CZK
      // Calculation: 1000 / 24.545 / 1 = 40.74 EUR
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
      // 1000 CZK to HUF where 100 HUF = 6.176 CZK
      // Calculation: 1000 / 6.176 / 100 = 1.6191709844559585 HUF
      expect(result).toBeCloseTo(1.6191709844559585, 12);
    });
    
    it('should handle zero amount correctly', () => {
      const rate = {
        country: 'EMU',
        currency: 'euro',
        amount: 1,
        code: 'EUR',
        rate: 24.545
      };
      
      const result = convertCzkToCurrency(0, rate);
      expect(result).toBe(0);
    });
    
    it('should handle edge case with very small rate', () => {
      const rate = {
        country: 'Test Country',
        currency: 'test currency',
        amount: 1,
        code: 'TST',
        rate: 0.001
      };
      
      const result = convertCzkToCurrency(1000, rate);
      // 1000 CZK to TST where 1 TST = 0.001 CZK
      // Calculation: 1000 / 0.001 / 1 = 1000000 TST
      expect(result).toBeCloseTo(1000000, 2);
    });
  });
});
