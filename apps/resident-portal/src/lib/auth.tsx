import { useCallback } from 'react';
import { useAuth } from 'zitejs/auth';

/**
 * The signed-in person, if any. Browsing is public; starting an application,
 * the dashboard, tasks, profile and reviews need a sign-in.
 */
export function useSession() {
  const { user, isLoading, loginWithRedirect, logout } = useAuth();

  /** Sign in and come back to `hashPath` (default: exactly where they are). */
  const signIn = useCallback(
    (hashPath?: string) => {
      if (hashPath) {
        const target = `${window.location.origin}${hashPath.startsWith('/') ? hashPath : `/${hashPath}`}`;
        loginWithRedirect({ redirectUrl: target });
        return;
      }
      loginWithRedirect({ redirectUrl: window.location.href });
    },
    [loginWithRedirect],
  );

  const signOut = useCallback(() => {
    logout();
  }, [logout]);

  const name = user ? ([user.firstName, user.lastName].filter(Boolean).join(' ').trim() || (user as { name?: string }).name || user.email) : '';
  return { user: user ?? null, isLoading, signIn, signOut, name };
}
