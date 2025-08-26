import { SortFieldEnum, SortDirectionEnum } from './enums';
import type { CurrencyRate } from '../types/currency';

// Sorting Utilities
export const sortRates = (
  rates: CurrencyRate[],
  field: SortFieldEnum,
  direction: SortDirectionEnum
): CurrencyRate[] => {
  return [...rates].sort((a, b) => {
    let comparison = 0;
    
    switch (field) {
      case SortFieldEnum.COUNTRY:
        comparison = a.country.localeCompare(b.country);
        break;
      case SortFieldEnum.CURRENCY:
        comparison = a.currency.localeCompare(b.currency);
        break;
      case SortFieldEnum.CODE:
        comparison = a.code.localeCompare(b.code);
        break;
      case SortFieldEnum.AMOUNT:
        comparison = a.amount - b.amount;
        break;
      case SortFieldEnum.RATE:
        comparison = a.rate - b.rate;
        break;
      default:
        comparison = 0;
    }
    
    return direction === SortDirectionEnum.ASC ? comparison : -comparison;
  });
};
