import React from 'react';
import { SortFieldEnum, SortDirectionEnum } from '../../../helpers/enums';
import * as S from '../CurrencyConverter.styles';

interface TableHeaderProps {
  sortField: SortFieldEnum;
  sortDirection: SortDirectionEnum;
  onSort: (field: SortFieldEnum) => void;
}

const TableHeader: React.FC<TableHeaderProps> = ({
  sortField,
  sortDirection,
  onSort
}) => {
  return (
    <S.TableHeader>
      <tr>
        <S.SortableTableHeaderCell 
          onClick={() => onSort(SortFieldEnum.COUNTRY)}
          $sorted={sortField === SortFieldEnum.COUNTRY}
          $direction={sortDirection}
        >
          Country {sortField === SortFieldEnum.COUNTRY && (sortDirection === SortDirectionEnum.ASC ? '↑' : '↓')}
        </S.SortableTableHeaderCell>
        <S.SortableTableHeaderCell 
          onClick={() => onSort(SortFieldEnum.CURRENCY)}
          $sorted={sortField === SortFieldEnum.CURRENCY}
          $direction={sortDirection}
        >
          Currency {sortField === SortFieldEnum.CURRENCY && (sortDirection === SortDirectionEnum.ASC ? '↑' : '↓')}
        </S.SortableTableHeaderCell>
        <S.SortableTableHeaderCell 
          onClick={() => onSort(SortFieldEnum.CODE)}
          $sorted={sortField === SortFieldEnum.CODE}
          $direction={sortDirection}
        >
          Code {sortField === SortFieldEnum.CODE && (sortDirection === SortDirectionEnum.ASC ? '↑' : '↓')}
        </S.SortableTableHeaderCell>
        <S.SortableTableHeaderCell 
          onClick={() => onSort(SortFieldEnum.AMOUNT)}
          $sorted={sortField === SortFieldEnum.AMOUNT}
          $direction={sortDirection}
        >
          Amount {sortField === SortFieldEnum.AMOUNT && (sortDirection === SortDirectionEnum.ASC ? '↑' : '↓')}
        </S.SortableTableHeaderCell>
        <S.SortableTableHeaderCell 
          onClick={() => onSort(SortFieldEnum.RATE)}
          $sorted={sortField === SortFieldEnum.RATE}
          $direction={sortDirection}
        >
          Rate (CZK) {sortField === SortFieldEnum.RATE && (sortDirection === SortDirectionEnum.ASC ? '↑' : '↓')}
        </S.SortableTableHeaderCell>
      </tr>
    </S.TableHeader>
  );
};

export default TableHeader;
