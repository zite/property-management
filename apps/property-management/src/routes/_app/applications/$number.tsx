import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/applications/$number')({ component: () => <Page page={P.application} need="leasing.manage" /> });
