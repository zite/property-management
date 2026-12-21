import { lazy, Suspense, useEffect, type ComponentType } from 'react';
import { Navigate, useNavigate, useParams } from '@/lib/router';
import { Toaster } from '@project/components/ui/sonner';
import { TooltipProvider } from '@project/components/ui/tooltip';
import type { Capability } from '@project/shared/roles';
import { AppShell } from './components/shell/AppShell';
import { EmptyState } from './components/primitives/bits';
import { errorMessage } from './lib/errors';
import { useBootstrap } from './lib/queries';
import { useTheme } from './lib/theme';
import { useWorkspace, WorkspaceProvider } from './lib/workspace';

/**
 * Every page is lazy — an area whose code fails to load only breaks itself —
 * and the likeliest next pages are prefetched once the browser is idle.
 */

function page<K extends string>(loader: () => Promise<Record<K, ComponentType>>, name: K) {
  const load = () => loader().then(m => ({ default: m[name] }));
  return { Component: lazy(load), load };
}

export const P = {
  home: page(() => import('./pages/HomePage'), 'HomePage'),
  inbox: page(() => import('./pages/InboxPage'), 'InboxPage'),
  tasks: page(() => import('./pages/TasksPage'), 'TasksPage'),
  messages: page(() => import('./pages/MessagesPage'), 'MessagesPage'),
  announcements: page(() => import('./pages/AnnouncementsPage'), 'AnnouncementsPage'),
  workOrders: page(() => import('./pages/WorkOrdersPage'), 'WorkOrdersPage'),
  workOrder: page(() => import('./pages/WorkOrderPage'), 'WorkOrderPage'),
  schedules: page(() => import('./pages/SchedulesPage'), 'SchedulesPage'),
  inspections: page(() => import('./pages/InspectionsPage'), 'InspectionsPage'),
  inspection: page(() => import('./pages/InspectionPage'), 'InspectionPage'),
  vendors: page(() => import('./pages/VendorsPage'), 'VendorsPage'),
  vendor: page(() => import('./pages/VendorPage'), 'VendorPage'),
  leasing: page(() => import('./pages/LeasingPage'), 'LeasingPage'),
  application: page(() => import('./pages/ApplicationPage'), 'ApplicationPage'),
  listing: page(() => import('./pages/ListingPage'), 'ListingPage'),
  leases: page(() => import('./pages/LeasesPage'), 'LeasesPage'),
  lease: page(() => import('./pages/LeasePage'), 'LeasePage'),
  residents: page(() => import('./pages/ResidentsPage'), 'ResidentsPage'),
  resident: page(() => import('./pages/ResidentPage'), 'ResidentPage'),
  properties: page(() => import('./pages/PropertiesPage'), 'PropertiesPage'),
  property: page(() => import('./pages/PropertyPage'), 'PropertyPage'),
  unit: page(() => import('./pages/UnitPage'), 'UnitPage'),
  owners: page(() => import('./pages/OwnersPage'), 'OwnersPage'),
  owner: page(() => import('./pages/OwnerPage'), 'OwnerPage'),
  accounting: page(() => import('./pages/AccountingPage'), 'AccountingPage'),
  reports: page(() => import('./pages/ReportsPage'), 'ReportsPage'),
  report: page(() => import('./pages/ReportPage'), 'ReportPage'),
  settings: page(() => import('./pages/SettingsPage'), 'SettingsPage'),
  view: page(() => import('./pages/ViewPage'), 'ViewPage'),
};

function usePrefetchPages() {
  useEffect(() => {
    const run = () => [P.workOrders, P.workOrder, P.leases, P.lease, P.properties, P.property, P.inbox, P.tasks, P.accounting].forEach(p => void p.load().catch(() => undefined));
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (idle) idle(run);
    else window.setTimeout(run, 1500);
  }, []);
}

export function Page({ page: { Component }, need }: { page: { Component: ComponentType }; need?: Capability }) {
  const ws = useWorkspace();
  if (need && !ws.can(need)) {
    return <EmptyState className="flex-1" title="You don’t have access to this page" description={`Your role (${ws.me.role}) can’t open it. An admin can change your role in Settings → Team.`} />;
  }
  return (
    <Suspense fallback={<div className="min-h-0 flex-1" />}>
      <Component />
    </Suspense>
  );
}

function BootScreen({ state, onRetry, message }: { state: 'loading' | 'error'; onRetry: () => void; message?: string }) {
  return (
    <div className="grid h-[100dvh] place-items-center bg-canvas px-6">
      <div className="flex max-w-sm flex-col items-center text-center animate-fade-up">
        <img src="/favicon.svg" alt="" className="mb-5 h-11 w-11 rounded-xl shadow-md" />
        {state === 'error' ? (
          <>
            <h1 className="text-[16px] font-semibold">This app couldn’t load</h1>
            <p className="mt-1.5 text-[14px] text-muted-foreground">{message ?? 'The workspace didn’t respond. If you opened this in a new browser, make sure you’re signed in to your organization.'}</p>
            <button type="button" onClick={onRetry} className="mt-4 h-9 rounded-md border bg-background px-3 text-[14px] shadow-xs hover:bg-accent">Try again</button>
          </>
        ) : (
          <>
            <h1 className="text-[15px] font-medium">Loading your workspace</h1>
            <div className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-muted">
              <div className="h-full w-1/3 rounded-full bg-primary/70" style={{ animation: 'boot-slide 1.2s ease-in-out infinite' }} />
            </div>
            <style>{'@keyframes boot-slide{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}'}</style>
          </>
        )}
      </div>
    </div>
  );
}

export function Redirect({ to }: { to: string }) {
  return <Navigate to={to} replace />;
}

export function LegacyWorkOrder() {
  const params = useParams();
  return <Navigate to={`/work-orders/${params.number}`} replace />;
}

export function SettingsRedirect() {
  const ws = useWorkspace();
  return <Navigate to={ws.me.role === 'Admin' ? '/settings/general' : '/settings/profile'} replace />;
}

function Boot() {
  const { data, isError, error, refetch } = useBootstrap();
  usePrefetchPages();

  if (isError) {
    const refusal = errorMessage(error, '');
    return <BootScreen state="error" message={/deactivated/i.test(refusal) ? refusal : undefined} onRetry={() => void refetch()} />;
  }
  if (!data) return <BootScreen state="loading" onRetry={() => void refetch()} />;

  return (
    <WorkspaceProvider data={data}>
      <AppShell />
    </WorkspaceProvider>
  );
}

/** Old links were /#/path; send them on to /path. */
function useHashLinks() {
  const navigate = useNavigate();
  useEffect(() => {
    const go = () => {
      const h = window.location.hash;
      if (h.startsWith('#/')) navigate(h.slice(1), { replace: true });
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, [navigate]);
}

export default function App() {
  const { resolved } = useTheme();
  useHashLinks();
  return (
    <TooltipProvider delayDuration={350} skipDelayDuration={200}>
      <Boot />
      <Toaster position="bottom-right" theme={resolved} closeButton richColors={false} toastOptions={{ className: 'text-[14px]' }} />
    </TooltipProvider>
  );
}
