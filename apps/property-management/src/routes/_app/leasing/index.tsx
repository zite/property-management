import { createFileRoute } from '@tanstack/react-router';
import { Redirect } from '../../../App';

export const Route = createFileRoute('/_app/leasing/')({ component: () => <Redirect to="/leasing/applications" /> });
