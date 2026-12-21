import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/vendors/')({ component: () => <Page page={P.vendors} need="vendors.manage" /> });
