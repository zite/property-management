import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/work-orders/$number')({ component: () => <Page page={P.workOrder} need="maintenance.create" /> });
