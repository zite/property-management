import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/inspections/$id')({ component: () => <Page page={P.inspection} need="maintenance.manage" /> });
