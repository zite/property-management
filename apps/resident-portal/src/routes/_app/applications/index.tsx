import { createFileRoute } from '@tanstack/react-router';
import { Page, MyApplicationsPage } from '../../../App';

export const Route = createFileRoute('/_app/applications/')({ component: () => <Page><MyApplicationsPage /></Page> });
