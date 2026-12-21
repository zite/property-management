import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/settings/$section')({ component: () => <Page page={P.settings} /> });
