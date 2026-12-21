import { lazy, Suspense, useEffect, type ReactNode } from 'react';
import { Navigate, Outlet, useNavigate } from '@/lib/router';
import { Toaster } from 'sonner';
import { TooltipProvider } from '@project/components/ui/tooltip';
import { Layout, areasFor } from './components/Layout';
import { SignInPrompt } from './components/SignInPrompt';
import { Container, LinkButton, PageSkeleton } from './components/ui';
import { useSession } from './lib/auth';
import { useBrand } from './lib/brand';
import { useMe, usePortal } from './lib/queries';
import { initSystemTheme, useIsDark } from './lib/theme';

// Before the first render, so a dark-mode visitor never sees a white flash.
initSystemTheme();

/**
 * Resident Portal: public listings and rental applications, plus separate
 * areas for residents, owners and vendors.
 *
 * Every page loads on demand, so one area's code never slows another's.
 */

export const HomesPage = lazy(() => import('./pages/public/HomesPage'));
export const ListingPage = lazy(() => import('./pages/public/ListingPage'));
export const ApplyPage = lazy(() => import('./pages/public/ApplyPage'));
export const MyApplicationsPage = lazy(() => import('./pages/public/MyApplicationsPage'));
export const ApplicationStatusPage = lazy(() => import('./pages/public/ApplicationStatusPage'));
export const AccountPage = lazy(() => import('./pages/public/AccountPage'));
export const ResidentHomePage = lazy(() => import('./pages/resident/ResidentHomePage'));
export const PaymentsPage = lazy(() => import('./pages/resident/PaymentsPage'));
export const PayPage = lazy(() => import('./pages/resident/PayPage'));
export const MaintenancePage = lazy(() => import('./pages/resident/MaintenancePage'));
export const NewRequestPage = lazy(() => import('./pages/resident/NewRequestPage'));
export const RequestPage = lazy(() => import('./pages/resident/RequestPage'));
export const LeasePage = lazy(() => import('./pages/resident/LeasePage'));
export const DocumentsPage = lazy(() => import('./pages/resident/DocumentsPage'));
export const MessagesPage = lazy(() => import('./pages/resident/MessagesPage'));
export const OwnerHomePage = lazy(() => import('./pages/owner/OwnerHomePage'));
export const OwnerPropertyPage = lazy(() => import('./pages/owner/OwnerPropertyPage'));
export const StatementsPage = lazy(() => import('./pages/owner/StatementsPage'));
export const ApprovalsPage = lazy(() => import('./pages/owner/ApprovalsPage'));
export const OwnerDocumentsPage = lazy(() => import('./pages/owner/OwnerDocumentsPage'));
export const OwnerMessagesPage = lazy(() => import('./pages/owner/OwnerMessagesPage'));
export const VendorHomePage = lazy(() => import('./pages/vendor/VendorHomePage'));
export const VendorWorkOrderPage = lazy(() => import('./pages/vendor/VendorWorkOrderPage'));
export const VendorPaymentsPage = lazy(() => import('./pages/vendor/VendorPaymentsPage'));
export const VendorProfilePage = lazy(() => import('./pages/vendor/VendorProfilePage'));

export const Page = ({ children }: { children: ReactNode }) => <Suspense fallback={<PageSkeleton />}>{children}</Suspense>;

/** `/`: signed-in people land in their own area; everyone else sees homes for rent. */
export function Landing() {
  const { user, isLoading } = useSession();
  const me = useMe();
  if (isLoading || (user && me.isPending)) return <PageSkeleton variant="list" />;
  const first = areasFor(me.data)[0];
  if (user && first) return <Navigate to={first.to} replace />;
  if (user && (me.data?.applicant.applications ?? 0) > 0) return <Navigate to="/applications" replace />;
  return <Navigate to="/homes" replace />;
}

/** Gate for an area: sign in first, then prove the account has that role. */
export function RequireArea({ area, children }: { area: 'resident' | 'owner' | 'vendor'; children: ReactNode }) {
  const { user, isLoading } = useSession();
  const me = useMe();
  if (isLoading || (user && me.isPending)) return <PageSkeleton />;
  if (!user) {
    const copy = {
      resident: { title: 'Sign in to your resident portal', body: 'Use the email address on your lease to pay rent, request maintenance and see your documents.' },
      owner: { title: 'Sign in to your owner portal', body: 'Use the email address your property manager has on file to see statements, distributions and approvals.' },
      vendor: { title: 'Sign in to the vendor portal', body: 'Use the email address the property manager has on file for your company to see and update your work orders.' },
    }[area];
    return <SignInPrompt title={copy.title} body={copy.body} />;
  }
  const has = area === 'resident' ? me.data?.resident : area === 'owner' ? me.data?.owner : me.data?.vendor;
  if (!has) {
    return (
      <Container size="narrow" className="py-20 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">We couldn’t find {area === 'resident' ? 'a lease' : area === 'owner' ? 'owner access' : 'vendor access'} for {user.email}</h1>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          {area === 'resident'
            ? 'If you just signed a lease, the office may not have added this email yet. Contact them and ask to be invited to the portal.'
            : 'Ask your property manager to enable portal access for this email address.'}
        </p>
        <LinkButton to="/" variant="secondary" className="mt-6">Go to the portal home</LinkButton>
      </Container>
    );
  }
  return <Page>{children}</Page>;
}

export function Fallback() {
  return <Navigate to="/" replace />;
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
  const portal = usePortal();
  useBrand(portal.data?.settings.brandColor);
  const dark = useIsDark();
  useHashLinks();

  return (
    <TooltipProvider delayDuration={250}>
      <Layout>
        <Outlet />
      </Layout>
      <Toaster position="bottom-center" theme={dark ? 'dark' : 'light'} closeButton toastOptions={{ className: 'text-[15px] rounded-xl' }} />
    </TooltipProvider>
  );
}
