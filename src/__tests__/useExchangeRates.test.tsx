import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useExchangeRates } from '../hooks/useExchangeRates';

global.fetch = jest.fn();

const mockExchangeRatesData = `25 Aug 2025 #164
Country|Currency|Amount|Code|Rate
EMU|euro|1|EUR|24.545
USA|dollar|1|USD|20.988`;

describe('useExchangeRates', () => {
  let queryClient: QueryClient;
  
  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    });
    
    (global.fetch as jest.Mock).mockResolvedValue({
      text: () => Promise.resolve(mockExchangeRatesData),
    });
  });
  
  afterEach(() => {
    jest.clearAllMocks();
  });
  
  it('should return exchange rates data', async () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    );
    
    const { result } = renderHook(() => useExchangeRates(), { wrapper });
    
    expect(result.current.isLoading).toBe(true);
    
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    
    expect(result.current.data).toBeDefined();
    expect(result.current.data?.rates).toBeInstanceOf(Array);
    expect(result.current.data?.rates.length).toBeGreaterThan(0);
  });
});
