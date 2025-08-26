import React from 'react';
import type { CurrencyRate } from '../../../types/currency';
import * as S from '../CurrencyConverter.styles';

interface TableRowProps {
  rate: CurrencyRate;
  isSelected: boolean;
  onSelect: (code: string) => void;
}

const TableRow: React.FC<TableRowProps> = ({
  rate,
  isSelected,
  onSelect
}) => {
  return (
    <S.TableRow 
      selected={isSelected}
      onClick={() => onSelect(rate.code)}
    >
      <S.TableCell>{rate.country}</S.TableCell>
      <S.TableCell>{rate.currency}</S.TableCell>
      <S.TableCell>{rate.code}</S.TableCell>
      <S.TableCell>{rate.amount}</S.TableCell>
      <S.TableCell>{rate.rate.toFixed(4)}</S.TableCell>
    </S.TableRow>
  );
};

export default TableRow;
