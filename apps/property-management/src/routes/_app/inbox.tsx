import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../App';

export const Route = createFileRoute('/_app/inbox')({ component: () => <Page page={P.inbox} /> });
