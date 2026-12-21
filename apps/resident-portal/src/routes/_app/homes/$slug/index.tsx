import { createFileRoute } from '@tanstack/react-router';
import { Page, ListingPage } from '../../../../App';

export const Route = createFileRoute('/_app/homes/$slug/')({ component: () => <Page><ListingPage /></Page> });
