import { createFileRoute } from '@tanstack/react-router';
import { Page, AccountPage } from '../../App';

export const Route = createFileRoute('/_app/account')({ component: () => <Page><AccountPage /></Page> });
