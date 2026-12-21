import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/residents/')({ component: () => <Page page={P.residents} need="residents.manage" /> });
