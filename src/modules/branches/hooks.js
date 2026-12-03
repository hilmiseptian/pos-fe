import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/modules/auth/context';
import { branchService } from './service';

export const BRANCH_KEYS = {
  list: () => ['branches', 'all'],
};

/** Read branches for user assignment and transaction selectors. */
export function useBranchesForSelector() {
  const { token, user } = useAuth();
  const isOwner = user?.type === 'owner' || user?.type === 'superadmin';

  const query = useQuery({
    queryKey: BRANCH_KEYS.list(),
    queryFn: () => branchService.getAll(token),
    staleTime: 5 * 60 * 1000,
    enabled: !!token && isOwner,
  });

  return {
    branches: isOwner ? (query.data ?? []) : (user?.branches ?? []),
    isLoading: isOwner ? query.isLoading : false,
    error: isOwner ? query.error : null,
  };
}
