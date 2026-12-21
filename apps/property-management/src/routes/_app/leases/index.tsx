import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/leases/')({ component: () => <Page page={P.leases} need="residents.manage" /> });
