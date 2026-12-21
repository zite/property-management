import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/views/$id')({ component: () => <Page page={P.view} /> });
