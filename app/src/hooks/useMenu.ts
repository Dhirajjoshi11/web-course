
import { useQuery } from '@tanstack/react-query';
import { ApiError, getItems } from '../api';

// Load menu items using TanStack Query.
export function useMenu(customer: number | null) {
  return useQuery({
    queryKey: ['menu', customer],

    queryFn: ({ signal }) => {
      if (customer === null) {
        throw new Error('Customer is not available.');
      }

      return getItems(customer, signal);
    },

    enabled: customer !== null,

    // Keep menu data fresh for five minutes.
    staleTime: 5 * 60 * 1000,

    // Retry only HTTP 429 and server errors (5xx).
    retry: (failureCount, error) =>
      error instanceof ApiError &&
      (error.status === 429 || error.status >= 500) &&
      failureCount < 3,

    // Respect Retry-After or use exponential backoff.
    retryDelay: (attempt, error) =>
      error instanceof ApiError && error.retryAfter
        ? error.retryAfter * 1000
        : Math.min(1000 * 2 ** attempt, 30_000),
  });
}
