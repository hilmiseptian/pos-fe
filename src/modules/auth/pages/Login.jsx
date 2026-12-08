import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import {
  AtSign,
  Lock,
  Eye,
  EyeOff,
  AlertTriangle,
  Building2,
} from 'lucide-react';
import { useAuth } from '@/modules/auth/context';
import { userLogin, userSelectBranch } from '@/modules/auth/api';

export default function UserLogin() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { setToken, setUser } = useAuth();

  const [form, setForm] = useState({ login: '', password: '' });
  const [challenge, setChallenge] = useState(null);
  const [selectedBranchId, setSelectedBranchId] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError(null);
  }

  async function handleCredentialsSubmit(event) {
    event.preventDefault();
    setError(null);

    try {
      setLoading(true);
      const response = await userLogin(form);
      setChallenge({
        token: response.data.token,
        user: response.data.user,
        emailVerified: response.data.email_verified,
      });
      setSelectedBranchId('');
      setForm((prev) => ({ ...prev, password: '' }));
    } catch (err) {
      setError(err.response?.data?.message ?? 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleBranchSubmit(event) {
    event.preventDefault();
    setError(null);

    try {
      setLoading(true);
      const response = await userSelectBranch(
        challenge.token,
        selectedBranchId,
      );
      const user = response.data.user;

      queryClient.clear();
      setToken(challenge.token);
      setUser(JSON.stringify(user));

      if (!challenge.emailVerified) {
        navigate('/verify-email', { replace: true });
        return;
      }

      navigate('/pos', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ?? 'Branch selection failed. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  function useDifferentAccount() {
    setChallenge(null);
    setSelectedBranchId('');
    setError(null);
  }

  const title = challenge ? 'Choose Your Branch' : 'Welcome Back';
  const subtitle = challenge
    ? 'Select the branch for this POS session' +
      (challenge.user.company?.name
        ? ' at ' + challenge.user.company.name + '.'
        : '.')
    : 'Sign in to your POS';

  return (
    <main className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <section className="bg-base-100 rounded-2xl shadow-lg w-full max-w-sm p-8">
        <h1 id="login-heading" className="text-2xl font-bold text-center mb-1">
          {title}
        </h1>
        <p className="text-sm text-center opacity-60 mb-6">{subtitle}</p>

        {error && (
          <div className="alert alert-error rounded-xl mb-4 py-3" role="alert">
            <AlertTriangle size={16} className="shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {!challenge ? (
          <form
            action="/login"
            method="post"
            aria-labelledby="login-heading"
            onSubmit={handleCredentialsSubmit}
            className="space-y-4">
            <div className="form-control gap-1">
              <label htmlFor="login" className="label py-0">
                <span className="label-text font-medium">Email or username</span>
              </label>
              <div className="input input-bordered flex items-center gap-2 min-h-12">
                <AtSign size={16} className="opacity-50" aria-hidden="true" />
                <input
                  id="login"
                  name="login"
                  type="text"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck="false"
                  className="grow text-base"
                  value={form.login}
                  onChange={(event) => set('login', event.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-control gap-1">
              <label htmlFor="password" className="label py-0">
                <span className="label-text font-medium">Password</span>
              </label>
              <div className="input input-bordered flex items-center gap-2 min-h-12">
                <Lock size={16} className="opacity-50" aria-hidden="true" />
                <input
                  id="password"
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  className="grow text-base"
                  value={form.password}
                  onChange={(event) => set('password', event.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass((visible) => !visible)}
                  className="btn btn-ghost btn-xs"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  aria-pressed={showPass}>
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button className="btn btn-primary w-full min-h-12" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Continue'}
            </button>

            <p className="text-center text-sm opacity-60">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="link link-primary">
                Register
              </Link>
            </p>
          </form>
        ) : (
          <form
            action="/login"
            method="post"
            aria-labelledby="login-heading"
            onSubmit={handleBranchSubmit}
            className="space-y-4">
            <div className="form-control gap-1">
              <label htmlFor="active-branch" className="label py-0">
                <span className="label-text font-medium">Branch</span>
              </label>
              <div className="select select-bordered flex items-center gap-2 min-h-12 text-base">
                <Building2 size={16} className="opacity-50" aria-hidden="true" />
                <select
                  id="active-branch"
                  name="branch_id"
                  className="grow"
                  value={selectedBranchId}
                  onChange={(event) => {
                    setSelectedBranchId(event.target.value);
                    setError(null);
                  }}
                  required
                  aria-describedby="branch-help">
                  <option value="" disabled>
                    Select a branch
                  </option>
                  {challenge.user.branches.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.name}{branch.city ? ' — ' + branch.city : ''}
                    </option>
                  ))}
                </select>
              </div>
              <p id="branch-help" className="text-xs opacity-60">
                This branch stays active until you log out.
              </p>
            </div>

            <button className="btn btn-primary w-full min-h-12" type="submit" disabled={loading}>
              {loading ? 'Opening POS...' : 'Continue to POS'}
            </button>
            <button
              type="button"
              className="btn btn-ghost w-full"
              onClick={useDifferentAccount}
              disabled={loading}>
              Use a different account
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
