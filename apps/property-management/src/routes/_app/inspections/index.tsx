import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/inspections/')({ component: () => <Page page={P.inspections} need="maintenance.manage" /> });
