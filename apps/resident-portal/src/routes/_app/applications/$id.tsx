import { createFileRoute } from '@tanstack/react-router';
import { Page, ApplicationStatusPage } from '../../../App';

export const Route = createFileRoute('/_app/applications/$id')({ component: () => <Page><ApplicationStatusPage /></Page> });
