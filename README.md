# Currency Converter App

A modern React application for converting Czech Koruna (CZK) to various foreign currencies with real-time exchange rates.

## Features

- Real-time exchange rate conversion
- Dark/light theme toggle
- Sortable exchange rate table
- Local storage persistence for user preferences
- Responsive design
- Unit tested components

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd momence_test
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Development Mode

To start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build

To build the application for production:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

## Testing

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm test -- --watch
```

### Run Specific Test Suites

```bash
# Run only component tests
npm test -- CurrencyConverter.test.tsx

# Run only service tests
npm test -- currencyService.test.ts

# Run only hook tests
npm test -- useExchangeRates.test.tsx
```

### Run Tests with Coverage

```bash
npm test -- --coverage
```

## Project Structure

```
src/
├── components/
│   └── currencyConverter/
│       ├── CurrencyConverter.tsx
│       ├── CurrencyConverter.styles.ts
│       ├── ThemeToggle.tsx
│       ├── ConversionResult.tsx
│       └── ExchangeRateTable/
│           ├── ExchangeRateTable.tsx
│           ├── TableHeader.tsx
│           └── TableRow.tsx
├── store/
│   ├── store.ts
│   └── currencySlice.ts
├── hooks/
│   └── useExchangeRates.ts
├── services/
│   └── currencyService.ts
├── helpers/
│   ├── constants.ts
│   ├── enums.ts
│   ├── sorting.ts
│   └── utils.ts
└── __tests__/
    ├── CurrencyConverter.test.tsx
    ├── currencyService.test.ts
    └── useExchangeRates.test.tsx
```

## Using the Application

1. **Currency Conversion**:
   - Enter an amount in CZK in the input field
   - Select a target currency from the dropdown
   - The converted amount will be displayed automatically

2. **Theme Toggle**:
   - Click the "Switch to Dark Theme" button to toggle between light and dark modes
   - Your theme preference is saved in localStorage

3. **Exchange Rate Table**:
   - View current exchange rates for various currencies
   - Click on column headers to sort the table by that column
   - Click again to toggle between ascending and descending order

4. **Data Persistence**:
   - Your last entered amount, selected currency, and theme preference are saved in localStorage
   - These values will be restored when you revisit the application

## Technologies Used

- React 18 with TypeScript
- Redux Toolkit for state management
- React Query for data fetching
- Styled Components for styling
- Jest and React Testing Library for testing
- Vite for build tooling

## Development

### Code Quality

- ESLint is configured for code linting
- Prettier is used for code formatting
- Husky git hooks enforce code quality on commit

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests
- `npm run test:coverage` - Run tests with coverage report
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Run ESLint with auto-fix

## API Integration

The application fetches exchange rates from the Czech National Bank (CNB) API. The data is refreshed automatically when the component mounts.

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript to be enabled
