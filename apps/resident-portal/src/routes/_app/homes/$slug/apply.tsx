import { createFileRoute } from '@tanstack/react-router';
import { Page, ApplyPage } from '../../../../App';

export const Route = createFileRoute('/_app/homes/$slug/apply')({ component: () => <Page><ApplyPage /></Page> });
