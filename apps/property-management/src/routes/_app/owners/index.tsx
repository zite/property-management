import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/owners/')({ component: () => <Page page={P.owners} need="owners.manage" /> });
