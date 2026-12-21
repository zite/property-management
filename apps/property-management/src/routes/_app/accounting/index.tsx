import { createFileRoute } from '@tanstack/react-router';
import { Redirect } from '../../../App';

export const Route = createFileRoute('/_app/accounting/')({ component: () => <Redirect to="/accounting/receivables" /> });
