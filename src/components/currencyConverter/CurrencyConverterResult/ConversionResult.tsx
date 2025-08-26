import React from 'react';
import { formatResult } from '../../../helpers/utils';
import * as S from '../CurrencyConverter.styles';

interface ConversionResultProps {
  czkAmount: number;
  convertedAmount: number;
  selectedCurrency: string;
  onCopyToClipboard: () => void;
}

const ConversionResult: React.FC<ConversionResultProps> = ({
  czkAmount,
  convertedAmount,
  selectedCurrency,
  onCopyToClipboard
}) => {
  if (convertedAmount <= 0) return null;
  
  const resultText = formatResult(czkAmount, convertedAmount, selectedCurrency);
  
  return (
    <S.ResultContainer>
      <S.ResultText>
        {resultText}
      </S.ResultText>
      <S.CopyButton onClick={onCopyToClipboard}>
        Copy Result
      </S.CopyButton>
    </S.ResultContainer>
  );
};

export default ConversionResult;
