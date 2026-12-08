import { useEffectOnce } from 'react-use';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { userLogout } from '../api';
import { alertSuccess } from '@/shared/utils/alert';
import { useAuth } from '@/modules/auth/context';

export default function UserLogout() {
  const { token, setToken, setUser } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  async function handleLogout() {
    try {
      await userLogout(token);
      await alertSuccess('Logged out successfully');
    } catch {
      // Clear the local branch session even when the API token has expired.
    } finally {
      setToken('');
      setUser('');
      queryClient.clear();
      navigate('/');
    }
  }

  useEffectOnce(() => {
    handleLogout();
  });

  return null;
}
