import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../../App';

export const Route = createFileRoute('/_app/accounting/$tab/$id')({ component: () => <Page page={P.accounting} need="accounting.view" /> });
