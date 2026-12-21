import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/vendors/$id')({ component: () => <Page page={P.vendor} need="vendors.manage" /> });
