import React from 'react';
import { ThemeEnum } from '../../helpers/enums';
import * as S from '../currencyConverter/CurrencyConverter.styles';

interface ThemeToggleProps {
  theme: ThemeEnum;
  onToggle: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle }) => {
  return (
    <S.ThemeToggle onClick={onToggle}>
      Switch to {theme === ThemeEnum.LIGHT ? 'Dark' : 'Light'} Theme
    </S.ThemeToggle>
  );
};

export default ThemeToggle;
