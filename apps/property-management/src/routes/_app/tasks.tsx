import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../App';

export const Route = createFileRoute('/_app/tasks')({ component: () => <Page page={P.tasks} /> });
