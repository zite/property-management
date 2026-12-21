import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../../App';

export const Route = createFileRoute('/_app/leases/$id/$tab')({ component: () => <Page page={P.lease} need="residents.manage" /> });
