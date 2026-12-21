import { Outlet as TsOutlet, useLocation as useTsLocation, useParams as useTsParams, useRouter } from '@tanstack/react-router';
import { createContext, forwardRef, useCallback, useContext, useLayoutEffect, useMemo, type AnchorHTMLAttributes, type CSSProperties, type MouseEvent, type ReactNode } from 'react';

/**
 * Navigation helpers shaped like the ones the app's pages were written with,
 * running on the app's file routes. Paths are plain strings ("/leases/42?tab=x").
 */

export type To = string | { pathname?: string; search?: string; hash?: string };
type NavOpts = { replace?: boolean; state?: unknown };

function useCurrent() {
  const loc = useTsLocation();
  return { pathname: loc.pathname, search: loc.searchStr ?? '', hash: loc.hash ? `#${loc.hash}` : '', state: loc.state as unknown };
}

function resolve(to: To, from: string): string {
  if (typeof to !== 'string') {
    const search = to.search ? (to.search.startsWith('?') ? to.search : `?${to.search}`) : '';
    const hash = to.hash ? (to.hash.startsWith('#') ? to.hash : `#${to.hash}`) : '';
    return `${to.pathname ?? from}${search}${hash}`;
  }
  if (to.startsWith('/')) return to;
  if (to.startsWith('?') || to.startsWith('#')) return `${from}${to}`;
  const base = from.replace(/\/+$/, '').split('/');
  for (const part of to.split('/')) {
    if (part === '..') base.pop();
    else if (part && part !== '.') base.push(part);
  }
  return base.join('/') || '/';
}

export function useLocation() {
  return useCurrent();
}

export function useNavigate() {
  const router = useRouter();
  const { pathname } = useCurrent();
  return useCallback(
    (to: To | number, opts?: NavOpts) => {
      if (typeof to === 'number') return router.history.go(to);
      const href = resolve(to, pathname);
      const state = (opts?.state ?? {}) as never;
      if (opts?.replace) router.history.replace(href, state);
      else router.history.push(href, state);
    },
    [router, pathname],
  );
}

export function useParams<T extends Record<string, string | undefined> = Record<string, string | undefined>>() {
  const params = useTsParams({ strict: false }) as Record<string, string | undefined>;
  return params as Partial<T> & Record<string, string | undefined>;
}

type SetParams = (next: URLSearchParams | Record<string, string> | ((prev: URLSearchParams) => URLSearchParams | Record<string, string>), opts?: NavOpts) => void;

export function useSearchParams(): [URLSearchParams, SetParams] {
  const { pathname, search } = useCurrent();
  const navigate = useNavigate();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const set = useCallback<SetParams>(
    (next, opts) => {
      const value = typeof next === 'function' ? next(new URLSearchParams(window.location.search)) : next;
      const qs = new URLSearchParams(value as Record<string, string>).toString();
      navigate(`${pathname}${qs ? `?${qs}` : ''}`, opts);
    },
    [navigate, pathname],
  );
  return [params, set];
}

export function Navigate({ to, replace, state }: { to: To } & NavOpts) {
  const navigate = useNavigate();
  const target = typeof to === 'string' ? to : JSON.stringify(to);
  useLayoutEffect(() => {
    navigate(to, { replace, state });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return null;
}

export type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & NavOpts & { to: To; reloadDocument?: boolean };

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ to, replace, state, reloadDocument, onClick, target, ...rest }, ref) {
  const { pathname } = useCurrent();
  const navigate = useNavigate();
  const href = resolve(to, pathname);
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || reloadDocument || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (target && target !== '_self')) return;
    e.preventDefault();
    navigate(href, { replace, state });
  };
  return <a ref={ref} href={href} target={target} onClick={handle} {...rest} />;
});

type NavState = { isActive: boolean; isPending: boolean };
export type NavLinkProps = Omit<LinkProps, 'className' | 'style' | 'children'> & {
  end?: boolean;
  className?: string | ((s: NavState) => string | undefined);
  style?: CSSProperties | ((s: NavState) => CSSProperties | undefined);
  children?: ReactNode | ((s: NavState) => ReactNode);
};

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(function NavLink({ to, end, className, style, children, ...rest }, ref) {
  const { pathname } = useCurrent();
  const path = resolve(to, pathname).split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  const here = pathname.replace(/\/+$/, '') || '/';
  const isActive = end ? here === path : here === path || here.startsWith(path === '/' ? '/' : `${path}/`);
  const s = { isActive, isPending: false };
  return (
    <Link
      ref={ref}
      to={to}
      aria-current={isActive ? 'page' : undefined}
      className={typeof className === 'function' ? className(s) : className}
      style={typeof style === 'function' ? style(s) : style}
      {...rest}
    >
      {typeof children === 'function' ? children(s) : children}
    </Link>
  );
});

const OutletCtx = createContext<unknown>(undefined);

export function Outlet({ context }: { context?: unknown }) {
  return (
    <OutletCtx.Provider value={context}>
      <TsOutlet />
    </OutletCtx.Provider>
  );
}

export function useOutletContext<T>() {
  return useContext(OutletCtx) as T;
}
