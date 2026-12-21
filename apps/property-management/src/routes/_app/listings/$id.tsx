import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/listings/$id')({ component: () => <Page page={P.listing} need="leasing.manage" /> });
