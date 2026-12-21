import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/residents/$id')({ component: () => <Page page={P.resident} need="residents.manage" /> });
