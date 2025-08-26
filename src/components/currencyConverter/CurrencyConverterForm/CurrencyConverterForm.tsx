import React from 'react';
import type { CurrencyRate } from '../../../types/currency';
import * as S from '../CurrencyConverter.styles';

interface CurrencyConverterFormProps {
  czkAmount: string;
  selectedCurrency: string;
  exchangeRates: CurrencyRate[];
  onAmountChange: (amount: string) => void;
  onCurrencyChange: (code: string) => void;
}

const CurrencyConverterForm: React.FC<CurrencyConverterFormProps> = ({
  czkAmount,
  selectedCurrency,
  exchangeRates,
  onAmountChange,
  onCurrencyChange
}) => {
  return (
    <S.ConverterContainer>
      <S.ConverterHeader>Currency Converter</S.ConverterHeader>
      <S.Form>
        <S.FormGroup>
          <S.Label>Amount in CZK:</S.Label>
          <S.Input
            type="number"
            value={czkAmount}
            onChange={(e) => onAmountChange(e.target.value)}
            min="0"
            step="any"
          />
        </S.FormGroup>
        
        <S.FormGroup>
          <S.Label>Convert to:</S.Label>
          <S.Select
            value={selectedCurrency}
            onChange={(e) => onCurrencyChange(e.target.value)}
          >
            {exchangeRates.map((rate) => (
              <option key={rate.code} value={rate.code}>
                {rate.code} - {rate.currency}
              </option>
            ))}
          </S.Select>
        </S.FormGroup>
      </S.Form>
    </S.ConverterContainer>
  );
};

export default CurrencyConverterForm;
