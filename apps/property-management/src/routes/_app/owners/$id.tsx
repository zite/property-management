import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/owners/$id')({ component: () => <Page page={P.owner} need="owners.manage" /> });
