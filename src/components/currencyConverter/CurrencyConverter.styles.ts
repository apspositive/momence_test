import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1000px;
  width: 100%;
  margin: 0 auto;
  padding: 30px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  height: 100svh;
  overflow: hidden;
  background-color: var(--background-color);
  color: var(--text-color);
  display: flex;
  flex-direction: column;
`;

export const AppHeader = styled.div`
width: 800px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
`;

export const Header = styled.h1`
  text-align: center;
  color: var(--text-color);
  margin-bottom: 30px;
`;

export const TableContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  margin-bottom: 20px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
`;

export const RatesTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
  background-color: var(--background-color);
`;

export const TableHeader = styled.thead`
  background-color: var(--header-background);
  position: sticky;
  top: 0;
`;

export const TableRow = styled.tr<{ selected?: boolean }>`
  &:nth-child(even) {
    background-color: var(--row-even);
  }
  
  &:hover {
    background-color: var(--row-hover);
    cursor: pointer;
  }
  
  ${props => props.selected && `
    background-color: var(--result-background) !important;
    color: white;
    
    &:hover {
      color: var(--result-background);
    }
  `}
`;

export const TableHeaderCell = styled.th`
  padding: 12px 15px;
  text-align: left;
  font-weight: 600;
  color: var(--text-color);
  border-bottom: 1px solid var(--border-color);
  font-size: 0.85rem;
`;

export const SortableTableHeaderCell = styled.th<{$sorted?: boolean; $direction?: 'asc' | 'desc' }>`
  padding: 12px 15px;
  text-align: left;
  font-weight: 600;
  color: var(--text-color);
  border-bottom: 1px solid var(--border-color);
  cursor: pointer;
  user-select: none;
  font-size: 0.85rem;
  
  &:hover {
    background-color: var(--row-hover);
  }
  
  ${props => props.$sorted && `
    background-color: var(--row-hover);
  `}
`;

export const TableCell = styled.td`
  padding: 12px 15px;
  border-bottom: 1px solid var(--border-color);
  color: var(--text-color);
`;

export const ConverterContainer = styled.div`
  background-color: var(--converter-background);
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
`;

export const ConverterHeader = styled.h2`
  margin-top: 0;
  color: var(--text-color);
  margin-bottom: 20px;
`;

export const Form = styled.form`
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  align-items: baseline;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 200px;
  justify-content: baseline;
  margin: 0 auto;
`;

export const Label = styled.label`
  margin-bottom: 5px;
  font-weight: 500;
  color: var(--text-color);
`;

export const Date = styled.p`
  text-align: center;
  color: var(--text-color);
`;

export const Input = styled.input<{ $invalid?: boolean }>`
  padding: 10px;
  border: 1px solid ${props => props.$invalid ? '#dc3545' : 'var(--border-color)'};
  border-radius: 4px;
  font-size: 16px;
  background-color: var(--background-color);
  color: var(--text-color);
  height: 40px;
  
  &:focus {
    outline: none;
    border-color: ${props => props.$invalid ? '#dc3545' : '#28a745'};
    box-shadow: 0 0 0 2px ${props => props.$invalid ? 'rgba(220, 53, 69, 0.25)' : 'rgba(40, 167, 69, 0.25)'};
  }
`;

export const Select = styled.select`
  padding: 10px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  font-size: 16px;
  background-color: var(--background-color);
  color: var(--text-color);
  height: 40px;
  
  &:focus {
    outline: none;
    border-color: #28a745;
    box-shadow: 0 0 0 2px rgba(40, 167, 69, 0.25);
  }
`;

export const ResultContainer = styled.div`
  margin-top: 20px;
  padding: 20px;
  background-color: var(--result-background);
  border-radius: 4px;
  border-left: 4px solid var(--result-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ResultText = styled.p`
  margin: 0;
  font-size: 18px;
  font-weight: 500;
  color: var(--result-text);
`;

export const CopyButton = styled.button`
  padding: 8px 12px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  
  &:hover {
    background-color: #218838;
  }
`;

export const ErrorMessage = styled.div`
  color: var(--error-text);
  background-color: var(--error-background);
  border: 1px solid var(--error-border);
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 20px;
`;

export const LoadingMessage = styled.div`
  text-align: center;
  padding: 20px;
  color: var(--text-color);
`;

export const ValidationError = styled.div`
  color: #dc3545;
  font-size: 14px;
  margin-top: 5px;
  text-align: left;
`;

export const Warning = styled.div`
  background-color: #fff3cd;
  border: 1px solid #ffeaa7;
  color: #856404;
  padding: 12px;
  border-radius: 4px;
  margin: 15px 0;
  text-align: center;
  font-weight: 500;
`;

export const ThemeToggle = styled.button`
  padding: 10px 15px;
  border: none;
  border-radius: 4px;
  background-color: #28a745;
  color: white;
  cursor: pointer;
  font-size: 14px;
  
  &:hover {
    background-color: #218838;
  }
`;
