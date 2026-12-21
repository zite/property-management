import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/work-orders/')({ component: () => <Page page={P.workOrders} need="maintenance.create" /> });
