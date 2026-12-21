import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/reports/$report')({ component: () => <Page page={P.report} need="reports.view" /> });
