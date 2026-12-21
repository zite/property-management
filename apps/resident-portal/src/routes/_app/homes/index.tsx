import { createFileRoute } from '@tanstack/react-router';
import { Page, HomesPage } from '../../../App';

export const Route = createFileRoute('/_app/homes/')({ component: () => <Page><HomesPage /></Page> });
