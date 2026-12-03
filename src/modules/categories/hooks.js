import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/modules/auth/context';
import { categoryService } from './service';

export const CATEGORY_KEYS = {
  list: () => ['categories', 'all'],
};

/** Read active categories for POS item and order views. */
export function useCategories() {
  const { token } = useAuth();

  return useQuery({
    queryKey: CATEGORY_KEYS.list(),
    queryFn: () => categoryService.getAll(token),
    staleTime: 5 * 60 * 1000,
    enabled: !!token,
  });
}
