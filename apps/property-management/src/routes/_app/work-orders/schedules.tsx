import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/work-orders/schedules')({ component: () => <Page page={P.schedules} need="maintenance.manage" /> });
