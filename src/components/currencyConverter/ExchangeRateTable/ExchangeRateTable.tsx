import React from 'react';
import type { CurrencyRate } from '../../../types/currency';
import { SortFieldEnum, SortDirectionEnum } from '../../../helpers/enums';
import * as S from '../CurrencyConverter.styles';
import TableHeader from './TableHeader';
import TableRow from './TableRow';

interface ExchangeRateTableProps {
  rates: CurrencyRate[];
  selectedCurrency: string;
  onCurrencySelect: (code: string) => void;
  sortField: SortFieldEnum;
  sortDirection: SortDirectionEnum;
  onSort: (field: SortFieldEnum) => void;
}

const ExchangeRateTable: React.FC<ExchangeRateTableProps> = ({
  rates,
  selectedCurrency,
  onCurrencySelect,
  sortField,
  sortDirection,
  onSort
}) => {
  return (
    <S.TableContainer>
      <S.RatesTable>
        <TableHeader 
          sortField={sortField}
          sortDirection={sortDirection}
          onSort={onSort}
        />
        <tbody>
          {rates.map((rate) => (
            <TableRow
              key={rate.code}
              rate={rate}
              isSelected={selectedCurrency === rate.code}
              onSelect={onCurrencySelect}
            />
          ))}
        </tbody>
      </S.RatesTable>
    </S.TableContainer>
  );
};

export default ExchangeRateTable;
