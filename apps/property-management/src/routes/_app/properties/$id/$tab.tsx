import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../../App';

export const Route = createFileRoute('/_app/properties/$id/$tab')({ component: () => <Page page={P.property} /> });
