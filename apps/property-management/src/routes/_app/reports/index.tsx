import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/reports/')({ component: () => <Page page={P.reports} need="reports.view" /> });
