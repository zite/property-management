import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/leasing/$tab')({ component: () => <Page page={P.leasing} need="leasing.manage" /> });
